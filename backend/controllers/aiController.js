// const OpenAI = require("openai");
// require("dotenv").config();

// const zhipu = new OpenAI({
//     apiKey: "f4e72e8e51204376acca7554ad0516a9.btQklrztuLnwwkOd",
//     baseURL: "https://open.bigmodel.cn/api/paas/v4"
// });

const getResponseWithAi = async (req, res) => {  
    try {
        const {text} = req.body  
        console.time("API Call");

        const response = await fetch("https://open.bigmodel.cn/api/paas/v4/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.BIG_MODAL_API_KEY}`
            },
            body: JSON.stringify({
                model: "glm-4.7-flash",  
                messages: [
                    { role: "system", content: "response in english" },
                    { role: "user", content: `give the category of this line ${text} in only one word ` }
                ],
                temperature: 0.7,
                max_tokens: 100,
                stream: false,
                thinking: { type: "disabled" } 
            })
        });

        console.timeEnd("API Call");
        const data = await response.json();
        console.log(data)
        // const content = data.choices[0].message.content;
 

        res.status(200).send({  
            success: true, 
            message: data
        });
       
    } catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

module.exports = getResponseWithAi;