import React, { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  updateDoc,
} from '@react-native-firebase/firestore';
import {
  Button,
  FlatList,
  Image,
  Text,
  TextInput,
  View,
} from 'react-native';

const db = getFirestore();

export default function ProductScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [editingId, setEditingId] = useState('');
  const [stock,setStock]=useState('');

  useEffect(() => {
    const subscriber = onSnapshot(
      collection(db, 'products'),
      querySnapshot => {
        const list: any[] = [];
        querySnapshot.forEach(d => {
          list.push({ id: d.id, ...d.data() });
        });
        setProducts(list);
      },

      error => {
        console.error('User listener failed:', error.message);
      },
    );

    return () => subscriber();
  }, []);

  

  const save = () => {
    const p = Number(price);
    if (!name || !category || !imageUrl || isNaN(p) || p <= 0) {
      return;
    }

    const data = { name, price: p, category, imageUrl, stock };

    if (editingId) {
      updateDoc(doc(db, 'products', editingId), data).then(() => {
        setPrice('');
        setStock('');
      });
    } else {
      addDoc(collection(db, 'products'), data).then(() => {
        setPrice('');
        setStock('');
      });
    }
  };

  const remove = (id: string) => {
    deleteDoc(doc(db, 'products', id)).then(() => {
      console.log('Product deleted!');
    });
  };

  return (
   
    <View style={{ flex: 1 }}>
      <Text>Product Manager</Text>

    <Button
        title={"Fetch JSON"}
        onPress={fetch}
      />
      <Button
        title={"Import Firestore"}
        onPress={import}
      />
      <Text>Downloaded: 0</Text>


      <FlatList
        data={item}
        renderItem={({ item }) => (
          <View>
            <Text>
              {item.category}
            </Text>
          </View>
        )}
        keyExtractor={item => item.id}
      />
    <TextInput
        placeholder="Search..."
        onChangeText={setSearch}
        value={search}
      />

      <TextInput placeholder="Price" onChangeText={setPrice} value={price} />
      <TextInput placeholder="Stock" onChangeText={setStock} value={stock} />

      <Button
        title={'Save'}
        onPress={save}
      />
      <Button
        title={'Cancel'}
        onPress={}
      />
      <FlatList
        data={products.filter(x =>
          (x.name || '').toLowerCase().includes(search.toLowerCase()),
        )}
        renderItem={({ item }) => (
          <View>
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: 50, height: 50 }}
            />
            <Text>
              {item.name}
            </Text>
            <Text>
                {item.category} 
            </Text>
            <Text>
                ${item.price} |Stock: {item.stock}
            </Text>

            <Button
              onPress={() => {
                setEditingId(item.id);
                setPrice(String(item.price));
                setStock(String(item.stock));
              }}
              title="Edit"
            />
            <Button onPress={() => remove(item.id)} title="Delete" />
          </View>
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

