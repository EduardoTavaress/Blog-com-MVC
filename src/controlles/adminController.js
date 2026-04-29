const postModel = require("../models/postModel")

const adminController = {
    //GET /ADMIN
 index: (req, res) => {
    const posts = postModel.getAllPosts()

    res.render('admin', { posts })
    },

    //GET /ADMIN/CREAT
    create: (req, res) => {
        res.render('newPostForm')
    },

    // POST /ADMIN/CREATE
    save: (req, res) => {
        const { title, content } = req.body

        const newPost = postModel.creatPost(title, content)
        postModel.savePost(newPost)

        res.redirect('/admin')
        
    },
    //GET /ADMIN/ADIT/:ID
    edit: (req, res) => {
        const id = req.params.id

        const post = postModel.getPostByID(id)

        res.render('editPostForm', { post })
        
    },

    //POST /ADMIN/UPDATE/:ID
    update: (req, res) => {
        const id = req.params.id
        const { title, content } = req.body

        postModel.updatePost(id, { title, content })

        res.redirect('/admin')
    },
    
    //POST /ADMIN/DELETE/:ID
    delete: (req, res) => {
        const id = req.params.id

        postModel.deletePost(id)

        res.redirect('/admin')
    }
}

module.exports = adminController