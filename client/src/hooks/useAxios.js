
import { useCookies } from 'react-cookie';
import {jwtDecode} from 'jwt-decode'
import dayjs from 'dayjs'
import axios from 'axios';


 const useAxios = () => {
    const [cookies, setCookie, removeCookie] = useCookies(['token']);

    if (cookies.token) {
        const axiosProtected = axios.create({
            baseURL: import.meta.env.VITE_SERVER_LINK,
            withCredentials: true,
        });

        axiosProtected.interceptors.request.use(async (req) => {
            const user = jwtDecode(cookies.token);
            const isExpired = dayjs.unix(user.exp).diff(dayjs()) < 1;
            if (!isExpired) {
                return req;
            }
            console.log('Access token expired!');

            localStorage.removeItem('cart');
            localStorage.removeItem('cart_goods');
            localStorage.removeItem('role');
            removeCookie('token');
            throw new axios.Cancel('Access token expired!');
        });
        return axiosProtected;
    } else {
        return axios.create({
            baseURL: import.meta.env.VITE_SERVER_LINK,
            withCredentials: false,
        });
    }
}

export default useAxios;
