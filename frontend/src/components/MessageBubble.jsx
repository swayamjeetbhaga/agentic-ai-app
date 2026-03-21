// src/components/MessageBubble.jsx
// function MessageBubble({ role, content }) {
//   return (
// <div
// className={`d-flex mb-3 ${
// role === "user" ? "justify-content-end" : "justify-content-start"
// }`}
// >
// <div
// className={
// role === "user" ? "rounded-message-user" : "rounded-message-assistant"
// }
// >
// {content || <span className="opacity-50">...</span>}
// </div>
// </div>
// );
// }
// export default MessageBubble; 

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function MessageBubble({ role, content }) {
  return (
    <div className={`d-flex mb-3 ${role === "user" ? "justify-content-end" : "justify-content-start"}`}>
      <div className={role === "user" ? "rounded-message-user" : "rounded-message-assistant"}>
        {content
          ? role === "assistant"
            ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            : content
          : <span className="opacity-50">...</span>
        }
      </div>
    </div>
  );
}

export default MessageBubble;