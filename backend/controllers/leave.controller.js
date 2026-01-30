import db from "../config/db.js"


export const leaveApply = async (req, res) => {
    const { leave_type, start_date, end_date, reason } = req.body;

    try {
        await db.query(
            `INSERT INTO leave_requests
        (employee_id,leave_type,start_date,end_date,reason)
        values (?,?,?,?,?)`,
            [req.user.id, leave_type, start_date, end_date, reason]
        );

        res.json({ message: "leave applied successfully" });
    } catch (error) {
        console.log(error)
        res.status(500).
            json({ message: "server error" });
    }
}

export const getMyLeaves = async (req, res) => {
    try {
        const [rows] = await db.query(
            `
      SELECT 
        id,
        leave_type,
        start_date,
        end_date,
        reason,
        manager_comment,
        created_at,
        COALESCE(status, 'pending') AS status
      FROM leave_requests
      WHERE employee_id = ?
      ORDER BY created_at DESC
      `,
            [req.user.id]
        );

        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};




export const getPendingLeaves = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT 
        lr.id,
        u.name AS employee_name,
        u.email AS employee_email,
        lr.leave_type,
        lr.start_date,
        lr.end_date,
        lr.reason,
        lr.status,
        lr.created_at
       FROM leave_requests lr
       JOIN users u ON lr.employee_id = u.id
       WHERE lr.status = 'pending'
       AND lr.employee_id != ?
       ORDER BY lr.created_at ASC`,
            [req.user.id]
        );

        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: "server error" });
    }
};


export const approveLeave = async (req, res) => {
    const { leave_id } = req.params;
    const { manager_comment } = req.body;

    try {
        // 1. get pending leave
        const [rows] = await db.query(
            `SELECT * FROM leave_requests WHERE status='pending' AND id=?`,
            [leave_id]
        );

        if (rows.length === 0) {
            return res.status(400).json({
                message: "leave not found or already processed",
            });
        }

        const leave = rows[0];

        // 2. calculate days
        const startDate = new Date(leave.start_date);
        const endDate = new Date(leave.end_date);

        const days =
            Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

        // 3. get employee leave balance
        const [balanceRows] = await db.query(
            `SELECT vacation_days, sick_days, casual_days
       FROM leave_balances
       WHERE user_id=?`,
            [leave.employee_id]
        );

        if (balanceRows.length === 0) {
            return res.status(400).json({
                message: "leave balance not found",
            });
        }

        const balance = balanceRows[0];

        // 4. check available balance
        let availableDays;

        if (leave.leave_type === "vacation") {
            availableDays = balance.vacation_days;
        } else if (leave.leave_type === "sick") {
            availableDays = balance.sick_days;
        } else {
            availableDays = balance.casual_days;
        }

        if (availableDays < days) {
            return res.status(400).json({
                message: "insufficient leave balance",
            });
        }

        // 5. approve leave
        await db.query(
            `UPDATE leave_requests
       SET status='approved', manager_comment=?
       WHERE id=?`,
            [manager_comment || null, leave_id]
        );

        // 6. deduct balance
        const column =
            leave.leave_type === "vacation"
                ? "vacation_days"
                : leave.leave_type === "sick"
                    ? "sick_days"
                    : "casual_days";

        await db.query(
            `UPDATE leave_balances
       SET ${column} = ${column} - ?
       WHERE user_id=?`,
            [days, leave.employee_id]
        );

        res.json({ message: "leave approved successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};



export const rejectLeave = async (req, res) => {
    const { leave_id } = req.params;
    const { manager_comment } = req.body;

    try {
        const [rows] = await db.query(
            `SELECT * FROM leave_requests WHERE status='pending' AND id=?`,
            [leave_id]
        );

        if (rows.length === 0) {
            return res.status(500)
                .json({ message: "leave not found or already processed" });
        }



        await db.query(
            `UPDATE leave_requests SET status='rejected' ,manager_comment=? WHERE id=?`,
            [manager_comment || null, leave_id]
        );

        res.json({ message: "leave rejected successfully" })
    } catch (error) {
        console.log(error);
        res.status(500)
            .json({ message: "server error" });

    }

}

export const getMyLeaveBalance = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT vacation_days, sick_days, casual_days
       FROM leave_balances
       WHERE user_id = ?`,
            [req.user.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Leave balance not found" });
        }

        res.json(rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};


export const getEmployeeLeaveBalance = async (req, res) => {
    const { employeeId } = req.params;

    try {
        const [rows] = await db.query(
            `SELECT vacation_days, sick_days, casual_days
       FROM leave_balances
       WHERE user_id = ?`,
            [employeeId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Leave balance not found" });
        }

        res.json(rows[0]);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};


export const getLeaveCalendar = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT
         lr.id,
         u.name AS employee_name,
         lr.leave_type,
         lr.start_date,
         lr.end_date
       FROM leave_requests lr
       JOIN users u ON lr.employee_id = u.id
       WHERE lr.status = 'approved'
       ORDER BY lr.start_date ASC`
        );

        res.json(rows);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};
