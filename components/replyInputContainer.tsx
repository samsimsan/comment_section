// This is the container that will be triggered when the user clicks on the reply button


type replyProps = {
    isReply: boolean
    submitReply: () => void,
    input: string,
    setInput: (value: string) => void
};

const ReplyInputContainer = ({ isReply, submitReply, input, setInput }: replyProps) => {
    return (
        <div className={`p-4 ${isReply ? 'ml-4' : ''} bg-gray-100 rounded-lg`}>
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Write a comment..."
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={() => submitReply()}
                className='bg-gray-300 hover:bg-gray-300/60 transition duration-150 px-3 py-1 mt-4 text-sm text-gray-700 font-medium'
            >
                Submit
            </button>
        </div>
    )
}

export default ReplyInputContainer