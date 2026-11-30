import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';

import Navigation from '../Components/Navigation';
import { Login } from '../Components/Login';
import { Register } from '../Components/Register';
import { Home } from '../Components/Home';
import Services from '../Components/CarServices/Services';
import CreateService from '../Components/CarServices/CreateService';
import UpdateService from '../Components/CarServices/UpdateService';
import Employees from '../Components/Employees/Employees';
import CreateEmployee from '../Components/Employees/CreateEmployee';
import UpdateEmployee from '../Components/Employees/UpdateEmployee';
import ManageOrders from '../Components/Orders/ManageOrders';
import Cart from '../Components/Orders/Cart';
import Orders from '../Components/Orders/Orders';
import Stats from '../Components/Statistics/Stats';
import ContactForm from '../Components/ContactForm';
import { Receipt } from '../Components/Receipt/Receipt';
import { Account } from '../Components/PersonalPage/Account';
import CreateCar from '../Components/Car/CreateCar';
import UpdateCar from '../Components/Car/UpdateCar';
import UserInfo from '../Components/PersonalPage/UserInfo';
import UserCars from '../Components/PersonalPage/UserCars';
import Users from '../Components/Users/Users';
import CreateClient from '../Components/Users/CreateClient';
import UserChangePassword from '../Components/PersonalPage/UserChangePassword';
import CreateGood from '../Components/Goods/CreateGood';
import UpdateGood from '../Components/Goods/UpdateGood';
import Goods from '../Components/Goods/Goods';
import Feedbacks from '../Components/Feedback/Feedbacks';
import AddFeedBack from '../Components/Feedback/AddFeedBack';
import UserCarsInfo from '../Components/Users/UserCars/UserCarsInfo';
import UserOrdersInfo from '../Components/Users/UserOrders/UserOrdersInfo';
import UserPersonalInfo from '../Components/Users/UserPersonalInfo/UserPersonalInfo';
import AddUserCars from '../Components/Users/UserCars/AddUserCars';
import Invoices from '../Components/Invoices/Invoices';
import CreateInvoice from '../Components/Invoices/CreateInvoice';
import UpdateInvoice from '../Components/Invoices/UpdateInvoice';
import InvoiceGood from '../Components/Invoices/InvoicesGoods/InvoiceGood';
import InvoiceAddGoods from '../Components/Invoices/InvoicesGoods/InvoiceAddGoods';
import CreateProvider from '../Components/Invoices/CreateProvider';
import EmployeeStatsMonthly from '../Components/Statistics/EmployeeStatsMonthly';
import EmployeeStatsTotal from '../Components/Statistics/EmployeeStatsTotal';

const AppRoutes = () => {
	const [cookies, setCookie, removeCookie] = useCookies(['token']);

	const tokenExists = cookies.token !== undefined;

	{ !tokenExists ? localStorage.removeItem('role') : <></> }

	return (
		<div className="wrapper">
			<Router>
				<Navigation />
				<Routes>
					{/* Якщо аутентифікований */}
					<>
						{/* Для усіх */}
						<Route path="/" element={<Home />} />
						<Route path="/services" element={<Services />} />
						<Route path="/goods" element={<Goods />} />
						<Route path="/employees" element={<Employees />} />
						<Route path="/receipt/:id" element={localStorage.getItem('role') ? <Receipt /> : <Home />}></Route>
						<Route path="/feedbacks" element={<Feedbacks />} />

						{/* Тільки для адміна */}
						{localStorage.getItem('role') === 'admin' && (
							<>
								<Route path="/clients" element={<Users />} />
								<Route path="/clients/create_client" element={<CreateClient />} />
								<Route path="/client/:id/cars" element={<UserCarsInfo />} />
								<Route path="/client/:id/cars/update_client_car/:id" element={<UpdateCar />} />
								<Route path="/client/:id/cars/add_client_car" element={<AddUserCars />} />
								<Route path="/client/:id/orders" element={<UserOrdersInfo />} />
								<Route path="/client/:id/info" element={<UserPersonalInfo />} />
								<Route path="/invoices" element={<Invoices />} />
								<Route path="/invoices/create_invoice" element={<CreateInvoice />} />
								<Route path="invoices/invoice/:id" element={<UpdateInvoice />} />
								<Route path='/invoices/invoice/:id/good/:id' element={<InvoiceGood />} />
								<Route path='/invoices/invoice/:id/add_goods' element={<InvoiceAddGoods />} />
								<Route path="/create_provider" element={<CreateProvider />} />
								<Route path="/employee_stats_monthly" element={<EmployeeStatsMonthly />} />
								<Route path="/employee_stats_total" element={<EmployeeStatsTotal />} />
								<Route path="/services/create_service" element={<CreateService />} />
								<Route path="/services/update_service/:id" element={<UpdateService />} />
								<Route path="/goods/create_good" element={<CreateGood />} />
								<Route path="/goods/update_good/:id" element={<UpdateGood />} />
								<Route path="/employees/create_employee" element={<CreateEmployee />} />
								<Route path="/employees/update_employee/:id" element={<UpdateEmployee />} />
								<Route path="/orders" element={<ManageOrders />} />
								<Route path="/stats" element={<Stats />} />
							</>
						)}

						{/* Тільки для звичайного користувача */}
						<>
							<Route path="/cart" element={<Cart />} />
							<Route
								path="/orders"
								element={localStorage.getItem('role') === 'user' ? <Orders /> : <Home />}
							/>
							<Route path="/contact_form" element={<ContactForm />}></Route>
							<Route path="/create_car" element={<CreateCar />}></Route>
							<Route path="/update_car/:id" element={<UpdateCar />}></Route>
							<Route path='/account' element={localStorage.getItem('role') ? <Navigate to="/account/account-general" /> : <Account />}></Route>
							<Route path='/account/account-general' element={localStorage.getItem('role') ? <UserInfo /> : <Navigate to="/account" />}></Route>
							<Route path='/account/account-cars' element={localStorage.getItem('role') && localStorage.getItem('role') === 'user' ? <UserCars /> : <Navigate to="/account" />}></Route>
							<Route path='/account/account-change-password' element={localStorage.getItem('role') ? <UserChangePassword /> : <Navigate to="/account" />} ></Route>
							<Route path="/add_feedback" element={localStorage.getItem('role') === 'user' ? <AddFeedBack /> : <Navigate to="/feedbacks" />}></Route>
						</>
					</>
					{/* // Якщо не аутентифікований */}
					<>
						<Route path="/login" element={localStorage.getItem('role') ? <Navigate to="/" /> : <Login />} />
						<Route
							path="/register"
							element={localStorage.getItem('role') ? <Navigate to="/" /> : <Register />}
						/>
					</>
					{/* Загальне перенаправлення на головну сторінку */}
					<Route path="*" element={<Navigate to="/" />} />
				</Routes>
			</Router>
		</div>
	);
};

export default AppRoutes;
