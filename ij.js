  
                //  1
  
  // const { Sequelize, DataTypes, Model } = require('sequelize');     

// const sequelize = new Sequelize('database_name', 'username', 'password', {
//     host: 'localhost',
//     dialect: 'mysql'
// });

// const User = sequelize.define('User', {
//     id: {
//         type: DataTypes.INTEGER,
//         primaryKey: true,
//         autoIncrement: true
//     },
//     name: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     email: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         unique: true,
//         validate: {
//             isEmail: {
//                 msg: "Must be a valid email address"
//             }
//         }
//     },
//     password: {
//         type: DataTypes.STRING,
//         allowNull: false,
    
//         validate: {
//             checkPasswordLength(value) {
//                 if (!value || value.length <= 6) {
//                     throw new Error('Password length must be greater than 6 characters');
//                 }
//             }
//         }
//     },
//     role: {
//         type: DataTypes.ENUM('user', 'admin'),
//         defaultValue: 'user'
//     }
// }, {
//     timestamps: true, 
//     hooks: {
//         beforeCreate: (user, options) => {
//             if (!user.name || user.name.length <= 2) {
//                 throw new Error('Name length must be greater than 2 characters');
//             }
//         }
//     }
// });





// class Post extends Model {}

// Post.init({
//     id: {
//         type: DataTypes.INTEGER,
//         primaryKey: true,
//         autoIncrement: true
//     },
//     title: {
//         type: DataTypes.STRING,
//         allowNull: false
//     },
//     content: {
//         type: DataTypes.TEXT,
//         allowNull: false
//     },
//     userId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//             model: 'Users', 
//             key: 'id'
//         }
//     }
// }, {
//     sequelize,
//     modelName: 'Post',
//     timestamps: true,
//     paranoid: true 
// });




// class Comment extends Model {}

// Comment.init({
//     id: {
//         type: DataTypes.INTEGER,
//         primaryKey: true,
//         autoIncrement: true
//     },
//     content: {
//         type: DataTypes.TEXT,
//         allowNull: false
//     },
//     postId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//             model: 'Posts',
//             key: 'id'
//         }
//     },
//     userId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         references: {
//             model: 'Users',
//             key: 'id'
//         }
//     }
// }, {
//     sequelize,
//     modelName: 'Comment',
//     timestamps: true
// });


// User.hasMany(Post, { foreignKey: 'userId' });
// Post.belongsTo(User, { foreignKey: 'userId' });

// User.hasMany(Comment, { foreignKey: 'userId' });
// Comment.belongsTo(User, { foreignKey: 'userId' });

// Post.hasMany(Comment, { foreignKey: 'postId' });
// Comment.belongsTo(Post, { foreignKey: 'postId' });

// module.exports = {
//     sequelize,
//     User,
//     Post,
//     Comment
// };


                                //2




// const express = require('express');
// const router = express.Router();
// const userController = require('../controllers/user.controller');

// router.post('/register', userController.createUser);

// module.exports = router;
// const { User } = require('../models'); 

// const createUser = async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;

        
//         const existingUser = await User.findOne({ where: { email } });
//         if (existingUser) {
//             return res.status(400).json({ 
//                 message: "Email already exists! Please use another email." 
//             });
//         }

       
//         const newUser = User.build({
//             name,
//             email,
//             password,
//             role
//         });

     
//         await newUser.save();

      
//         return res.status(201).json({
//             message: "User created successfully!",
//             user: {
//                 id: newUser.id,
//                 name: newUser.name,
//                 email: newUser.email,
//                 role: newUser.role
//             }
//         });

//     } catch (error) {
      
//         if (error.name === 'SequelizeValidationError') {
//             const messages = error.errors.map(err => err.message);
//             return res.status(400).json({ 
//                 message: "Validation Error", 
//                 errors: messages 
//             });
//         }

  
//         return res.status(500).json({ 
//             message: "Internal Server Error", 
//             error: error.message 
//         });
//     }
// };

// module.exports = {
//     createUser
// };
                        //   3
// const { User, Post, Comment } = require('../models');


// const updateUser = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { name, role } = req.body;

     
//         const user = await User.findByPk(id);
//         if (!user) {
//             return res.status(404).json({ message: "User not found!" });
//         }

   
//         user.name = name || user.name;
//         user.role = role || user.role;
//         await user.save();

//         return res.status(200).json({ message: "User updated successfully", user });
//     } catch (error) {
//         if (error.name === 'SequelizeValidationError') {
//             return res.status(400).json({ message: "Validation Error", errors: error.errors.map(e => e.message) });
//         }
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };


// const deleteUser = async (req, res) => {
//     try {
//         const { id } = req.params;

   
//         const user = await User.findByPk(id);
//         if (!user) {
//             return res.status(404).json({ message: "User not found!" });
//         }

  
//         await user.destroy();
//         return res.status(200).json({ message: "User deleted successfully" });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };

// const getAllUsers = async (req, res) => {
//     try {
//         const users = await User.findAll({
//             include: [
//                 {
//                     model: Post,
//                 },
//                 {
//                     model: Comment
//                 }
//             ]
//         });
//         return res.status(200).json({ users });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };

// module.exports = {
//     createUser: require('./user.controller').createUser, 
//     updateUser,
//     deleteUser,
//     getAllUsers
// };






// const userController = require('../controllers/user.controller');


// router.post('/register', userController.createUser);

// router.put('/:id', userController.updateUser);


// router.delete('/:id', userController.deleteUser);


// router.get('/', userController.getAllUsers);

// module.exports = router;

//                         //   4



// const { Post, User, Comment } = require('../models');

// const createPost = async (req, res) => {
//     try {
//         const { title, content, userId } = req.body;

//         const userExists = await User.findByPk(userId);
//         if (!userExists) {
//             return res.status(404).json({ message: "User not found! Cannot create post." });
//         }

//         const newPost = await Post.create({ title, content, userId });
//         return res.status(201).json({ message: "Post created successfully", post: newPost });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };

// const getAllPosts = async (req, res) => {
//     try {
//         const posts = await Post.findAll({
//             include: [
//                 {
//                     model: User,
//                     attributes: ['id', 'name', 'email']
//                 },
//                 {
//                     model: Comment,
//                     include: [{ model: User, attributes: ['id', 'name'] }]
//                 }
//             ]
//         });
//         return res.status(200).json({ posts });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };

// module.exports = { createPost, getAllPosts };


                             //5
// const { Post, User } = require('../models');
// const { Op } = require('sequelize'); 


// const deletePost = async (req, res) => {
//     try {
//         const { id } = req.params;

//         const post = await Post.findByPk(id);
//         if (!post) {
//             return res.status(404).json({ message: "Post not found!" });
//         }

//         await post.destroy(); 
//         return res.status(200).json({ message: "Post soft-deleted successfully" });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };
// const getDeletedPosts = async (req, res) => {
//     try {
//         const deletedPosts = await Post.findAll({
//             where: {
//                 deletedAt: {
//                     [Op.ne]: null 
//                 }
//             },
//             paranoid: false 
//         });
//         return res.status(200).json({ deletedPosts });
//     } catch (error) {
//         return res.status(500).json({ message: "Server Error", error: error.message });
//     }
// };

// module.exports = {
//     createPost: require('./post.controller').createPost,
//     getAllPosts: require('./post.controller').getAllPosts,
//     deletePost,
//     getDeletedPosts
// };
