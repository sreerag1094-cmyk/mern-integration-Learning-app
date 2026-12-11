const create = (req,res)=>{
try {
    
    const {title,description,duration,price}  = req.body
    if(!title || !description || !duration || !price){
        return res.status(400).json({error:"All Fields Are Required"})
    }
    //image
    if(!req.file){
        return res.status(400).json({error:"image not found"
    })
    }



    //image upload by multer
    console.log(req.file, "image uploaded by multer");
    
} catch (error) {
    console.log(error);
    res.status(error.status || 500).json({error:error.message || "internal Server Error"})
    
}
}

module.exports = {
    create
}