const nodemailer = require('nodemailer')

exports.sentToEmail = async (req, res) => {
    const { name, email, message } = req.body;
    try {
        if(!name || !email || !message){
            return res.status(404).json({message:'Data is required!!!'})
        }

        const transpoter = nodemailer.createTransport({
            service: 'gmail',
            auth:{
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        })

        await transpoter.sendMail({
            from: `"${name}" <${email}>`,
            to: process.env.MAIL_RECEIVER,
            subject: `มีข้อความใหม่จาก ${name}`,
            html: `
                <h3>ชื่อ: ${name}</h3>
                <p><strong>อีเมล:</strong> ${email}</p>
                <p><strong>ข้อความ:</strong> ${message}</p>
            `,
        })

        res.status(200).json({message:'ส่งอีเมลสำเร็จ'})
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error" });
    }
};
