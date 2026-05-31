import { FlatList } from "react-native";
import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses }) {
 return (
   <FlatList
     data={expenses}
     renderItem={(itemData) => <ExpenseItem {...itemData.item} />}
     keyExtractor={(item) => item.id}
   />
 );
}

export default ExpenseList;