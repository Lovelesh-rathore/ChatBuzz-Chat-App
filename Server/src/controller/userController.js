import User from "../model/userModel.js";
import Message from "../model/messageModel.js";

export const GetAllUser = async (req, res, next) => {
  try {
    const user = req.user;
    const users = (await User.find({ _id: { $ne: user._id } })) || "";
    res.status(200).json({
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

export const CurrentUser = async (req, res, next) => {
  try {
    const recieverId = req.params.id;
    const sender = req.user;
    const Receiver = await User.findById(recieverId);
    res.status(200).json({
      data: Receiver,
    });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { senderId, recieverId, message } = req.body;
    const newMessage = await Message.create({
      senderId,
      recieverId,
      text: message,
    });

    res.status(201).json({
      message: "Message sent successfully",
      text: newMessage.text,
    });
  } catch (error) {
    next(error);
  }
};

export const receiveMessages = async (req, res, next) => {
  try {
    const receiver = req.params.id;
    const sender = req.user._id;

    const chats = await Message.find({
      $or: [
        { senderId: sender, recieverId: receiver },
        { senderId: receiver, recieverId: sender },
      ],
    }).sort({ timestamps: 1 });

    res
      .status(200)
      .json({ message: "Messages fetched successfully", data: chats });
  } catch (error) {
    next(error);
  }
};
