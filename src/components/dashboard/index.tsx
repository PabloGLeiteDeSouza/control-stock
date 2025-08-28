import Navbar from "./navbar"
import Sidebar from "./sidebar"

const Dashboard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="h-screen w-full flex flex-row bg-base-200">
            <Sidebar />
            <div className="w-full h-full">
                <Navbar/>
                <div className="w-full overflow-y-auto min-h-[calc(100%-64px)] max-h-[calc(100%-64px)] bg-base-100 rounded">
                    <div className="w-full p-5">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;