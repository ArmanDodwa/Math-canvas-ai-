import vision from '../service/ai.service.js'

const analyzeImage =async(req, res)=>{
    try {
        if(!req.file){
            return res.status(400).send({ error: "File not provided" });
        }
    
        const imagebuffer = req.file.buffer;
    
        const result  =  await vision.processImage(imagebuffer);
        if(!result){
            return res.status(500).send({error: 'Failed to analyze image'})
        }

        res.status(200).json({ description: result });

    } catch (error) {
        console.log('controlers error ', error)
        res.status(500).send({error: 'controlers error'})
    }
}

export default analyzeImage