import Dashboard from "@/components/dashboard"

export default function Home() {
    return (
        <Dashboard>
            {(() => {
                const result = []
                for (let i = 0; i < 100; i++) {
                    const item = (
                        <div key={i}>
                            <h1>Welcome to the Home Pages</h1>
                            <p>This is the main entry point of the application.</p>
                        </div>
                    )  
                    result.push(item);          
                }
                return result;
            })()}
        </Dashboard>
    );
}