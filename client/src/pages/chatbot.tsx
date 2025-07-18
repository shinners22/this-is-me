export default function Chatbot() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-semibold text-xl text-blue-900">Yiran Wang</div>
            <div className="hidden md:flex space-x-8">
              <a 
                href="/"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                Home
              </a>
              <a 
                href="/chatbot"
                className="text-blue-600 font-medium"
              >
                Yiran's Chatbot
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Chatbot Section */}
      <div className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-4">Chat with Yiran</h1>
            <p className="text-gray-600">Ask me anything about my experience, skills, or career aspirations!</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <iframe
              src="https://www.chatbase.co/chatbot-iframe/pQWpJKTQqrBtVsy54VPng"
              width="100%"
              style={{height: '100%', minHeight: '700px'}}
              frameBorder="0"
              title="Yiran's Chatbot"
            />
          </div>
        </div>
      </div>
    </div>
  );
}