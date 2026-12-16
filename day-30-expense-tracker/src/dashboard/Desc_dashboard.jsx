function Desc_dashboard(){

    return <>
    <div className="lg:col-span-4 p-4 rounded-xl border border-gray-200 h-25">
        <div className="flex justify-between items-center mb-4">
            <div>
                <h1 className="text-3xl">Dashboard</h1>
                <p>overview of your income, expense and savings</p>
            </div>
            <button className='bg-blue-500 px-6 py-2 text-white font-semibold'> + add transaction</button>
        </div>
    </div>
    </>
}

export default Desc_dashboard;