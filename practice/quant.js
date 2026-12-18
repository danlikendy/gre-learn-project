const compare = (prompt,a,b,key,why)=>({
  type:'Quantitative Comparison',prompt,quantities:[a,b],key:[key],why,
  options:['Quantity A is greater','Quantity B is greater','The two quantities are equal','The relationship cannot be determined']
})
const numeric = (prompt,key,why)=>({type:'Numeric Entry',prompt,key:[String(key)],why})
const choose = (prompt,values,key,why)=>({
  type:'Multiple Choice',prompt,options:values.split('|'),multi:Array.isArray(key),key:[key].flat(),why
})
const data = question=>({...question,type:'Data Interpretation',table:[
  ['Branch','2024 loans','2025 loans'],['North',800,1000],['East',600,780],['West',400,420]
]})
export const quant = [
 compare('0 < x < 1','x²','x',1,'Умножение положительного x на число меньше единицы уменьшает его.'),
 choose('A price rose by 25% and then fell by 20%. What was the net percentage change?','−5%|0%|4%|5%|10%',1,'100 × 1,25 × 0,8 = 100. Проценты считаются от разных баз.'),
 numeric('If 3(2x − 5) = 21, what is x?',6,'После деления на 3 получаем 2x = 12.'),
 compare('n is an integer and n² = 49.','n','0',3,'Подходят и 7, и −7. Знак определить нельзя.'),
 choose('Which of the following are divisors of 84?','4|6|8|12|16|21',[0,1,3,5],'84 = 2² × 3 × 7. Для 8 и 16 не хватает множителей 2.'),
 numeric('The mean of five numbers is 18. Removing one number lowers the mean to 16. What number was removed?',26,'Сумма уменьшилась с 5 × 18 до 4 × 16. Разность равна 26.'),
 data(choose('Which branch had the greatest percentage increase in loans?','North|East|West|North and East tied|All tied',1,'North вырос на 200/800 = 25%, East на 180/600 = 30%, West на 20/400 = 5%.')),
 data(numeric('How many more loans were made in total in 2025 than in 2024?',400,'Сложите приросты по строкам. 200 + 180 + 20 = 400.')),
 compare('A rectangle has perimeter 24.','Its area','36',3,'Квадрат 6 × 6 даёт равенство, прямоугольник 5 × 7 даёт 35.'),
 choose('A bag contains 3 red and 5 blue balls. Two are drawn at random without replacement. What is the probability both are red?','3/32|3/28|9/64|1/4|3/8',1,'После первого красного остаётся 2 красных из 7. Получаем 3/8 × 2/7 = 3/28.'),
 compare('A circle has radius 3.','Its circumference','18',0,'Длина окружности равна 6π, а π больше 3.'),
 numeric('A cyclist travels 12 km at 6 km/h and 12 km at 12 km/h. Find the average speed in km/h.',8,'Общее расстояние 24 км, время 2 + 1 = 3 часа.'),
 choose('Which values satisfy |2x − 3| < 5?','−1|0|2|3|4',[1,2,3],'Из −5 < 2x − 3 < 5 получаем −1 < x < 4. Границы исключены.'),
 compare('a and b are positive.','(a + b)²','a² + b²',0,'Разность 2ab строго положительна.'),
 numeric('How many distinct arrangements of the letters in LEVEL are possible?',30,'Из 5! перестановок исключаем повторы двух L и двух E. Получаем 120/(2 × 2).'),
 choose('A line passes through (−2, 5) and (4, −1). What is its y-intercept?','−3|−1|1|3|5',3,'Наклон −6/6 = −1. Подставляем (4, −1) в y = −x + b и получаем b = 3.'),
 compare('Set S consists of 2, 5, 8, 11, 14.','The median of S','The mean of S',2,'Пять равноотстоящих чисел симметричны относительно 8.'),
 choose('If 2ˣ = 8ʸ and y ≠ 0, what is x/y?','1/3|1|2|3|4',3,'8ʸ = 2³ʸ, поэтому x = 3y.'),
 numeric('Two pumps can fill a tank alone in 6 and 9 hours respectively. How many hours do they need together at constant rates?',3.6,'Общая скорость 1/6 + 1/9 = 5/18 резервуара в час. Время 18/5 часа.'),
 compare('x is a nonzero real number.','√(x²)','x',3,'Корень равен |x|. Для x = 2 получаем равенство, для x = −2 больше A.'),
 choose('Which lengths can be the third side of a triangle with sides 5 and 9?','4|5|9|13|14',[1,2,3],'Длина строго больше разности 9 − 5 и строго меньше суммы 9 + 5.'),
 numeric('Exactly 60% of a class study French, 45% study Spanish, and 15% study both. What percent study neither? Enter the number without the percent sign.',10,'Хотя бы один язык изучают 60 + 45 − 15 = 90%.'),
 compare('An integer k leaves remainder 3 when divided by 5.','The remainder when k² is divided by 5','4',2,'Квадрат имеет тот же остаток, что и 9 при делении на 5.'),
 choose('Each observation in a data set with standard deviation 4 is multiplied by −3 and then increased by 7. What is the new standard deviation?','4|5|7|12|19',3,'Сдвиг не меняет разброс. Масштаб умножает стандартное отклонение на |−3|.'),
 numeric('A fair coin is tossed four times. What is the probability of exactly two heads? Give a fraction or decimal.',0.375,'Выбрать две позиции из четырёх можно 6 способами. Вероятность 6/16 = 3/8.'),
 choose('The roots of x² − 7x + c = 0 differ by 1. What is c?','6|10|12|14|16',2,'Сумма корней 7, разность 1. Значит, корни 3 и 4, их произведение равно 12.'),
 compare('A right triangle has legs 6 and 8.','The length of the hypotenuse','The diameter of its circumscribed circle',2,'Середина гипотенузы равноудалена от всех вершин. Гипотенуза служит диаметром.'),
]
