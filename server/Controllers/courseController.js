const create = (req,res)=>{
try {
    console.log(req.file, "image uploaded by multer");
    
} catch (error) {
    console.log(error);
    res.status(error.status || 500).json({error:error.message || "internal Server Error"})
    
}
}

module.exports = {
    create
}