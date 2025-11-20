const Pdata = require('../model/model')

const appointP = async (req, res) => {
    try {
        const { name, age, gen, appo, dep, date } = req.body;

        const newP = new Pdata({
            name,
            age,
            gen,
            appo,
            dep,
            date
        });

        await newP.save();

        res.status(201).json({
            message: "Appointment booked successfully",
            data: newP
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = appointP;
