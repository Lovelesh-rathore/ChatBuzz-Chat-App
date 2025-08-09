import React, { use, useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import axios from "../config/api";
import { TbMessageHeart } from "react-icons/tb";

const Chatting = ({ selectedFriend }) => {
  const { user } = useAuth();
  const [currentFriend, setCurrentFriend] = useState("");
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState("-- No Messages --");

  const fetchCurrentUser = async () => {
    try {
      const res = await axios.get(`user/getCurrentUser/${selectedFriend}`);
      setCurrentFriend(res.data.data);
    } catch (error) {
      console.error("Error fetching current user:", error);
    }
  };

  const fetchMessages = () => {
    try {
    } catch (error) {}
  };

  useEffect(() => {
    if (selectedFriend) {
      fetchCurrentUser();
      fetchMessages();
    }
  }, [selectedFriend]);

  const handleSendMessage = async () => {
    try {
      const messagePack = {
        senderId: user._id,
        receiverId: selectedFriend,
        message: message,
      };

      const res = await axios.post("/user/send", messagePack);
      setMessage("");
      receiveMessages();
    } catch (error) {
      console.log(error);
    }
  };

  const receiveMessages = async () => {
    try {
      const res = await axios.get(`/user/getMessages/${selectedFriend}`);
      setChats(res.data.data);
    } catch (error) {
      setChats("----- No messages found -----");
    }
  };

  useEffect(() => {
    if (selectedFriend) {
      const interval = setInterval(() => {
        receiveMessages();
      }, 2000); // Fetch messages every 2 seconds

      return () => clearInterval(interval); // Cleanup on unmount
    }
  }, [selectedFriend]);

  if (!selectedFriend) {
    return (
      <>
        <div className="flex flex-col items-center justify-center h-[60vh] text-base-content">
          <h2 className="text-2xl font-semibold mb-2">Welcome to Chat Karo!</h2>
          <p className="mb-4">Select a friend to start chatting.</p>
          <TbMessageHeart className="text-9xl" />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="bg-base-200 p-3 flex border-b-2">
        <img
          src={currentFriend.profilePic}
          alt="profilePic"
          className="w-12 h-12 rounded-full mr-3 object-cover"
          onError={(e) => {
            console.log("Image failed to load:", currentFriend.profilePic);
            e.target.src = `https://placehold.co/600x400/?text=${currentFriend.fullName
              .charAt(0)
              .toUpperCase()}`;
          }}
          onLoad={() => {
            console.log("Image loaded successfully:", currentFriend.profilePic);
          }}
        />
        <div className="flex flex-col">
          <span className="text-2xl text-base-content">
            {currentFriend.fullName}
          </span>
          <span className="text-md text-base-content">
            @{currentFriend.userName}
          </span>
        </div>
      </div>

      <div className="p-3">
        <div className="border rounded-lg h-[87vh] flex flex-col bg-base-100 shadow">
          {/* Chat Messages */}
          <div className="h-[90%] overflow-y-auto p-4 space-y-3 text-base-content flex flex-col">
            {/* Example Messages */}
            {chats !== "-- No Messages --" ? (
              chats.map((chat, index) => (
                <div
                  className={`${
                    chat.senderId === user._id
                      ? "bg-secondary text-secondary-content self-end"
                      : "bg-primary text-primary-content self-start"
                  } p-3 rounded-lg max-w-[70%]`}
                  key={index}
                >
                  {chat.text}
                </div>
              ))
            ) : (
              <div className="text-error p-3 rounded-lg h-full flex justify-center items-center">
                {chats}
              </div>
            )}
          </div>

          {/* Message Input Area */}
          <div className="h-[10%] bg-base-200 border-t p-3 flex items-center gap-3 rounded-b-lg">
            <input
              type="text"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="input input-bordered flex-1"
            />
            <button onClick={handleSendMessage} className="btn btn-primary">
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatting;
