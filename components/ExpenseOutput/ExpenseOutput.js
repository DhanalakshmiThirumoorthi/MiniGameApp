import { View, StyleSheet } from "react-native";
import ExpenseList from "./ExpensesList";
import ExpenseSummary from "./ExpensesSummary";
import { GlobalStyles } from "../../constants/style";

const dummyData =[
{ id: 'e1', description: 'A pair of shoes', amount: 59.99, date: new Date('2022-12-19')},
{ id: 'e2', description: 'A pair of trousers', amount: 89.29, date: new Date('2022-12-18')},
{ id: 'e3', description: 'A t-shirt', amount: 19.99, date: new Date('2022-12-17')}, 
{ id: 'e4', description: 'A book', amount: 14.99, date: new Date('2022-12-16')},
{ id: 'e5', description: 'A pair of socks', amount: 9.99, date: new Date('2022-12-15')},
{ id: 'e6', description: 'A pair of shoes', amount: 59.99, date: new Date('2022-12-14')},
{ id: 'e7', description: 'A pair of trousers', amount: 89.29, date: new Date('2022-12-13')},
{ id: 'e8', description: 'A t-shirt', amount: 19.99, date: new Date('2022-12-12')}, 
{ id: 'e9', description: 'A book', amount: 14.99, date: new Date('2022-12-11')},
{ id: 'e10', description: 'A pair of socks', amount: 9.99, date: new Date('2022-12-10')},   
{ id: 'e11', description: 'A pair of shoes', amount: 59.99, date: new Date('2022-12-09')},
{ id: 'e12', description: 'A pair of trousers', amount: 89.29, date: new Date('2022-12-08')},
{ id: 'e13', description: 'A t-shirt', amount: 19.99, date: new Date('2022-12-07')}, 
{ id: 'e14', description: 'A book', amount: 14.99, date: new Date('2022-12-06')},
{ id: 'e15', description: 'A pair of socks', amount: 9.99, date: new Date('2022-12-05')}, 
]

function ExpenseOutput({ periodName }) {

 return (
   <View style={styles.container}>
     <ExpenseSummary expenses={dummyData} periodName={periodName}/>
     <ExpenseList expenses={dummyData}/>
   </View>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 0,
    backgroundColor: GlobalStyles.colors.primary700,
  },
});

export default ExpenseOutput;
   