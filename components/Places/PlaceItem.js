import {StyleSheet, View, Text} from 'react-native';

const PlaceItem = ({place}) => {
  return (
    <View style={styles.item}>
      <Text>{place.title}</Text>
    </View>
  );
};

export default PlaceItem;

const styles = StyleSheet.create({
  item: {
    padding: 15,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
}); 