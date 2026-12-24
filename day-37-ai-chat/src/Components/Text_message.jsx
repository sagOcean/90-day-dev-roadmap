function Text_message({onToggle}) {
  return <>
    <div className="flex justify-between items-center px-4 py-3  w-full max-w-3xl mx-auto border border-gray-300 rounded-xl gap-3">
        <textarea name="" id="" rows={1} placeholder="enter something" className="flex-1 min-w-0 outline-none resize-none"></textarea>
        <button
        onClick={onToggle} 
        className="h-10 w-10 rounded-full shrink-0 bg-black text-white text-center">→</button>

    </div>


  </>;
}

export default Text_message;
