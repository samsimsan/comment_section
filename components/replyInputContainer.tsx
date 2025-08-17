// This is the container that will be triggered when the user clicks on the reply button


type replyProps = {
    isReply: boolean
    submitReply: (cancelreply: boolean) => void,
    input: string,
    setInput: (value: string) => void
};

const ReplyInputContainer = ({ isReply, submitReply, input, setInput }: replyProps) => {
    return (
        <div className={`p-4 ${isReply ? 'ml-16' : 'ml-8'} rounded-lg`}>
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Write a comment..."
                className="w-full h-24 text-sm p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
                onClick={() => submitReply(false)}
                disabled={input.length === 0}
                className={`${input.length === 0 && 'cursor-not-allowed'} rounded-md bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition duration-150 px-4 py-2 mt-4 text-sm text-gray-600 font-medium`}
            >
                Submit
            </button>
            <button
                onClick={() => submitReply(true)}
                className='rounded-md hover:text-red-700 hover:bg-red-100 active:bg-gray-300 transition duration-150 px-4 py-2 mt-4 ml-4 text-sm text-gray-600 font-medium'
            >
                Cancel
            </button>
        </div>
    )
}

export default ReplyInputContainer