import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { AiOutlineLogout } from "react-icons/ai";


const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector(state => state.auth);

    const handleLogout = () => {
        dispatch(logout());
        // navigate("/login");
        // window.location.reload();
    };

    return (
        <div className="flex justify-end items-center px-6 py-4 bg-[#09152c] text-white">
            <div className="flex items-center gap-4">
                <p className="font-medium text-xl">Ronaldo</p>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white w-10 h-10 flex justify-center items-center cursor-pointer rounded-sm"
                >
                    <AiOutlineLogout size={20} />
                </button>
            </div>
        </div>
    );
};

export default Header;
