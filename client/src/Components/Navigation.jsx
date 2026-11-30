import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useCookies } from 'react-cookie';
import useAxios from '../hooks/useAxios';


const Navigation = () => {
	const axios = useAxios();

	const logoPath = import.meta.env.VITE_LOGO_WHITE_PATH;

	const [cookies, setCookie, removeCookie] = useCookies(['token']);

	const { items, totalPrice, id_car } = useSelector((state) => state.cart);

	const { items: itemsGoods, totalPrice: totalPriceGoods, } = useSelector((state) => state.cartGoods);

	const isMounted = useRef(false);



	useEffect(() => {
		if (isMounted.current) {
			localStorage.setItem('cart', JSON.stringify({ items, id_car }));
			localStorage.setItem('cart_goods', JSON.stringify({ items: itemsGoods }))
		}
		isMounted.current = true;
	}, [id_car, items, itemsGoods]);

	const handleLogout = async () => {
		localStorage.removeItem('cart');
		localStorage.removeItem('cart_goods');

		removeCookie('token');

		await axios
			.get('/logout')
			.then((res) => {
				localStorage.removeItem('role');
				location.reload(true);
			})
			.catch((err) => console.log(err));
	};
	return (
		<div className="nav_bar">
			<div className="nav_wrap">
				<div>
					<Link to={'/'}>
						<img src={logoPath} alt="" style={{ width: '150px' }} />
					</Link>
				</div>
				<div>
					<Link to={'/'}>Avtoservice</Link>
					<Link to={'/services'}>Послуги</Link>
					<Link to={'/goods'}>Товари</Link>
					{localStorage.getItem('role') === 'admin' ? <Link to={'/invoices'}>Накладні</Link> : <></>}

					<Link to={'/employees'}>Робітники</Link>
					{localStorage.getItem('role') === 'admin' ? <Link to={'/clients'}>Клієнти</Link> : <></>}

					{localStorage.getItem('role') ? <Link to={'/orders'}>Замовлення</Link> : <></>}
					{localStorage.getItem('role') === null ? (
						<Link to={'/contact_form'}>Онлайн запис</Link>
					) : (
						<></>
					)}
					<Link to={'/feedbacks'}>Відгуки</Link>
					{localStorage.getItem('role') == 'admin' ? <Link to={'/stats'}>Статистика</Link> : <></>}
				</div>
				<div>
					{localStorage.getItem('role') === 'admin' ? (
						<></>
					) : (
						<Link style={{ marginRight: '60px' }} to={'/cart'}>
							{' '}
							<img
								style={{ width: '30px', filter: 'invert()', paddingRight: '6px' }}
								src="https://cdn3.iconfinder.com/data/icons/feather-5/24/shopping-cart-1024.png"
								alt=""
							/>
							{items?.length > 0 || itemsGoods?.length > 0 ? `(${totalPrice + totalPriceGoods}₴)` : ''}
						</Link>
					)}
					<Link to={localStorage.getItem('role') ? '/account/account-general' : '/account'}>
						{' '}
						<img
							style={{
								width: '30px',
								filter: 'invert()',
								marginRight: '20px',
								paddingRight: '5px',
							}}
							src="https://cdn4.iconfinder.com/data/icons/glyphs/24/icons_user-512.png"
							alt=""
						/>
					</Link>
					{localStorage.getItem('role') ? (
						<span style={{ cursor: 'pointer' }} onClick={handleLogout}>
							<img
								style={{ height: '20px', filter: 'invert(1)' }}
								src="https://cdn0.iconfinder.com/data/icons/essentials-28/24/Exit-512.png"
								alt=""
							/>
						</span>
					) : (
						<></>
					)}
				</div>
			</div>
		</div>
	);
};

export default Navigation;
