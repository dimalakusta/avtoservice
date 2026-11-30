export const calcTotalPrice = (items) => {
	return items?.reduce((acc, item) => acc + Number(item.price) * item.count, 0);
};
