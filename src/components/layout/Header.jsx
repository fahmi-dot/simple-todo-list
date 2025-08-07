import Weather from '../weather/Weather';

const Header = () => {
    return (
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-5xl font-extrabold text-gray-800 mb-2">TO-DO LIST</h1>
                    <p className="text-gray-600">Kelola tugas dengan mudah dan efisien</p>
                </div>
                <Weather />
            </div>
        </header>
    );
};

export default Header;