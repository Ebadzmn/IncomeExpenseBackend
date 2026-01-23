"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = createPost;
exports.getPosts = getPosts;
const post_model_1 = require("../../DB/post.model");
function createPost(input) {
    return post_model_1.PostModel.create({
        id: String(input.id),
        name: input.name,
        title: input.title,
        description: input.description,
    }).then((doc) => ({
        id: doc.id,
        name: doc.name,
        title: doc.title,
        description: doc.description,
    }));
}
function getPosts() {
    return post_model_1.PostModel.find().then((docs) => docs.map((doc) => ({
        id: doc.id,
        name: doc.name,
        title: doc.title,
        description: doc.description,
    })));
}
//# sourceMappingURL=post.service.js.map