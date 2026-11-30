import React from 'react';
import { Link } from 'react-router-dom';


export const Home = () => {
	return (
		<div className="">
			<div className="top-background-img">
				<div className="main-info">
					<div className="text-cont">
						<p className="top-title">станція технічного обслуговування</p>
						<p className="top-title-name">автоназдім</p>
					</div>
				</div>
				<a className="scrol" href="#about">
					<span className="circle" />
				</a>
			</div>
			<div style={{height:"100vh"}} id="about" className="about-cont">
				<div className="about-cont-flex">
					<p className="ab-title">про нас</p>
					<div className="about-inf">
						<p className="ff-info">
							Завдяки злагодженості роботи всієї команди, нашим клієнтам не доводиться
							<br /> витрачати безліч часу на рішення всіх питань, пов'язаних з
							ремонтом <br /> і профілактичним оглядом автомобіля. Рішення приймається
							швидко, <br />
							професійно і не викликає сумніву, навіть у найвимогливіших
							автовласників.
						</p>
						<p className="pidhid">
							<span className="blackk">сучасний</span>
							<span className="blue">підхід</span>
						</p>
					</div>
					<div style={{ display: "flex", justifyContent: "space-between" }} className="time-slide">
						<div className="time-left-bl">
							<p className="timme">Ваш час найдорожчий</p>
							<p className="timme-p">
								Компанія "АвтоНазДім" - це постійно
								<br /> зростаюче і розвиваюче середовище
								<br /> професіоналів в напрямку
								<br /> автосервісу. Ми кожен день працюємо
								<br /> для того, щоб виконаною роботою
								<br /> дати людині позитивні емоції, комфорт
								<br /> і впевненість у наданих послугах.
							</p>
						</div>
						<div className="slider-block-right">
							<img style={{ height: "350px" }} src="/images/slider-1.JPG" alt="" />
						</div>
					</div>
				</div>
			</div>
			<div style={{height:"100vh"}} id="servicce" className="service-main-block">
				<div className="par">
					<p>послуги</p>
				</div>
				<div style={{paddingBottom:"50px"}}  className="cont-main-serv">
					<div className="top-block-serv">
						<div className="serv-info">
							<div className="infff"></div>
							<p className="titl">Комп'ютерна діагностика</p>
						</div>
						<div className="wrapp-contt">
							<div className="serv-info-s">
								<div className="infff"></div>
								<p className="titl">Діагностика ходової частини</p>
							</div>
						</div>
						<div className="wrap-container">
							<div className="serv-info-th">
								<div className="infff"></div>
								<p className="titl">
									Заміна фільтрів <br /> і рідин
								</p>
							</div>
						</div>
					</div>
					<div className="bot-block-serv">
						<div className="bott-serv-info">
							<div className="infff"></div>
							<p className="titl">Ремонт авто</p>
						</div>
						<div className="wrapp-contt">
							<div className="bott-serv-info-s">
								<div className="infff"></div>
								<p className="titl">діагностика систем кондиціювання</p>
							</div>
						</div>
						<div className="wrap-container">
							<div className="bott-serv-info-th">
								<div className="infff"></div>
								<p className="titl">розвал-сходження</p>
							</div>
						</div>
					</div>
					<div style={{textAlign:"center", paddingTop:"20px"}}>
						<Link style={{color:"black", fontSize:"20px"}} to="/services">Переглянути всі послуги</Link>
					</div>
				</div>
			</div>
		</div>
	);
};
