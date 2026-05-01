import { Outlet } from "react-router"

export const Home = () => {
    return (
    <>    
        <h1 className="text-red-500 dark:text-red-900 text-2xl font-bold">Home</h1>
        <Outlet/>
    </>
    )
}