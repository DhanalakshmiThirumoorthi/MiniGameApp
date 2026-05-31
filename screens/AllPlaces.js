import {StyleSheet, View, Text, FlatList} from 'react-native';
import PlaceItem from '../components/Places/PlaceItem';
import Button from '../components/UI/Button';
import { useNavigation } from '@react-navigation/native';

function AllPlaces() {
  const navigation = useNavigation();

  const renderPlaceItem = (itemData) => {
    return <PlaceItem place={itemData.item} />;
  };

  return (
    <View style={styles.container}>
    <Button style={styles.button} onPress={() => {navigation.navigate('AddPlaces') }} >Add Place</Button>
      <FlatList
        data={[]}
        keyExtractor={(item) => item.id}
        renderItem={renderPlaceItem}
      />
    </View>
  );
}

export default AllPlaces;

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    padding: 16,
  },
  button: {
    marginBottom: 16,
    color: 'white',
  },

})