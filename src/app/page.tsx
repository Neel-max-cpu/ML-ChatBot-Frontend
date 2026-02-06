import ChatContainer from "@/components/chats/ChatContainer";

export default function Home() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md h-full bg-white shadow-md">
        <ChatContainer />
      </div>
    </div>
  );
}
