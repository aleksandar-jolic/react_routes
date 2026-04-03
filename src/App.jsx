import AppRouter from "./routes/AppRouter";
import MainHeader from "./layouts/MainHeader";

function App() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <MainHeader />
            <main className="container flex-grow-1 d-flex flex-column">
                <AppRouter />
            </main>
            <footer className="mt-auto py-3 bg-light border-top text-center text-muted" style={{width: "100%"}}>
                <p className="mb-0">Copyright &copy; 2024 RouteOPedia. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App