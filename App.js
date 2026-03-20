import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useEffect } from 'react';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />

        {/* 👇 KHÔNG có tab */}
        <Stack.Screen name="Payment" component={PaymentScreen} />
        <Stack.Screen name="Success" component={SuccessScreen} />
        <Stack.Screen name="Scan" component={ScanScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function SplashScreen({ navigation }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("MainTabs"); // chuyển luôn, không quay lại splash
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.splashContainer}>

      <Image
        source={require("./assets/enjoy.png")}
        style={styles.splashImage}
      />

      <Text style={styles.splashTitle}>Scan, Pay & Enjoy!</Text>

      <Text style={styles.splashText}>
        scan products you want to buy at your
        favorite store and pay by your phone & enjoy happy, friendly Shopping!
      </Text>

    </View>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.headerHome}>
        <View>
          <Text style={styles.hello}>Hello 👋🏻 </Text>
          <Text style={styles.name}>Christie Doe</Text>
        </View>

        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={styles.avatar}
        />
      </View>

      <Text style={styles.title}>Your Insights</Text>
      <View style={styles.grid}>


        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Scan")}
        >
          <View style={styles.icon1}>
            <Image
              source={require("./assets/icon1.png")}
              style={styles.icon}
            /></View>
          <Text style={styles.cardTitle}>Scan new</Text>
          <Text style={styles.cardSub}>Scanned 483</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <View style={styles.icon2}>
            <Image
              source={require("./assets/icon2.png")}
              style={styles.icon}
            /></View>
          <Text style={styles.cardTitle}>Counterfeits</Text>
          <Text style={styles.cardSub}>Counterfeited 32</Text>
        </View>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("Notify")}
        >
          <View style={styles.icon3}>
            <Image
              source={require("./assets/icon3.png")}
              style={styles.icon}
            />
          </View>
          <Text style={styles.cardTitle}>Success</Text>
          <Text style={styles.cardSub}>Checkouts 8</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("History")}
        >
          <View style={styles.icon4}>
            <Image
              source={require("./assets/icon4.png")}
              style={styles.icon}
            />
          </View>
          <Text style={styles.cardTitle}>Directory</Text>
          <Text style={styles.cardSub}>History 26</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={styles.screenOptions}>

      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Notify"
        component={SuccessScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="notifications-outline" size={24} color={color} />
          ),
        }}
      />

      {/* 🔥 Scan FAKE TAB */}
      <Tab.Screen
        name="ScanTab"
        component={View} // 👈 không dùng thật
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="scan-outline" size={24} color={color} />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault(); // ❌ chặn tab
            navigation.navigate("Scan"); // ✅ mở full screen
          },
        })}
      />

      <Tab.Screen
        name="History"
        component={PaymentScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="time-outline" size={24} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="cart-outline" size={24} color={color} />
          ),
        }}
      />

    </Tab.Navigator>
  );
}

function CartScreen({ navigation }) {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "Orange Juice",
      brand: "Lauren’s",
      priceCart: 149,
      qty: 2,
      image: require("./assets/p1.png"),
    },
    {
      id: 2,
      name: "Skimmed Milk",
      brand: "Baskin’s",
      priceCart: 129,
      qty: 2,
      image: require("./assets/p2.png"),
    },
    {
      id: 3,
      name: "Aloe Vera Lotion",
      brand: "Marley’s",
      priceCart: 1249,
      qty: 1,
      image: require("./assets/p4.png"),
    },
  ]);

  // tăng số lượng
  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  // giảm số lượng
  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ));
  };

  // tính tổng tiền
  const total = cart.reduce((sum, item) => sum + item.priceCart * item.qty, 0);

  return (
    <View style={styles.Cartcontainer}>


      <TouchableOpacity
        style={styles.backCart}
        onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#ec961e" />
      </TouchableOpacity>


      <Text style={styles.cartTitle}>Your Cart 👍🏻</Text>
      {/* <ScrollView showsVerticalScrollIndicator={false}> */}
      {/* List */}
      {cart.map(item => (
        <View key={item.id} style={styles.cartItem}>
          <Image source={item.image} style={styles.cartImage} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.brand}>{item.brand}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.priceCart}>₹ {item.priceCart}</Text>
          </View>

          {/* Quantity */}
          <View style={styles.qtyBox}>
            <TouchableOpacity onPress={() => decreaseQty(item.id)}>
              <Text style={styles.qtyBtn}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyText}>{item.qty}</Text>

            <TouchableOpacity onPress={() => increaseQty(item.id)}>
              <Text style={styles.qtyBtn}>+</Text>
            </TouchableOpacity>
          </View>

        </View>
      ))}
      {/* </ScrollView> */}

      {/* Total */}
      <View style={styles.totalRow}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalPrice}>₹ {total}</Text>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.checkoutBtn}
        onPress={() => navigation.navigate("Payment")}>
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
          Proceed to checkout
        </Text>
      </TouchableOpacity>

    </View>
  );
}

function SuccessScreen({ navigation }) {
  return (
    <View style={styles.successContainer1}>
      <TouchableOpacity
        style={styles.backSuccess}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#6C7EE1" />
      </TouchableOpacity>
      <View style={styles.successContainer2}>
        <Image
          source={require("./assets/anh.png")}
          style={styles.successImage}
        />
        <Text style={styles.successTitle}>Payment Success, Yayy!</Text>
        <Text style={styles.successText}>we will send order details and invoice in your contact no. and registered email</Text>
        <TouchableOpacity style={styles.detailsBtn}>
          <Text style={styles.detailsText}>Check Details</Text>
          <Ionicons name="arrow-forward" size={18} color="#5A6CEA" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.downloadBtn}>
          <Text style={styles.downloadText}>Download Invoice</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ScanScreen({ navigation }) {
  return (
    <View style={styles.container2}>

      {/* BACK */}
      <TouchableOpacity
        style={styles.backScan}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#676565" />
      </TouchableOpacity>

      <View style={styles.imageWrapper}>
        <Image
          source={require("./assets/p1.png")}
          style={styles.product}
        />

        <Image
          source={require("./assets/x1.png")}
          style={styles.overlay1}
        />

        <Image
          source={require("./assets/x2.png")}
          style={styles.overlay2}
        />
      </View>

      <View style={styles.bottomCard}>
        <Image
          source={require("./assets/p1.png")}
          style={styles.smallImage}
        />

        <View>
          <Text style={{ color: "gray" }}>Lauren's</Text>
          <Text style={{ fontSize: 18, fontWeight: "600" }}>
            Orange Juice
          </Text>
        </View>

        <View style={styles.plus}>
          <Image
            source={require("./assets/add.png")}
            style={{ width: 20, height: 20 }}
          />
        </View>
      </View>

    </View>
  );
}

function PaymentScreen({ navigation }) {

  return (
    <View style={styles.Paycontainer}>
      <TouchableOpacity
        style={styles.backPay}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#25D482" />
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Checkout</Text>
        </View>
        <View>
          <Text style={styles.price}>₹ 1,527</Text>
          <Text style={styles.tax}>Including GST (18%)</Text>
        </View>
      </View>

      <View style={styles.paymentType}>
        <TouchableOpacity style={styles.creditBtn}>
          <Image
            source={require("./assets/card.png")}
            style={styles.icon}
          />
          <Text style={styles.creditText}>Credit card</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.appleBtn}>
          <Image
            source={require("./assets/apple.png")}
            style={styles.icon}
          />
          <Text style={styles.appleText}>Apple Pay</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Card number</Text>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="5261 4141 0151 8472"
          style={styles.input}
        />
        <Image
          source={require("./assets/Master.png")}
          style={styles.smallIcon}
        />
        <Image
          source={require("./assets/scan_card.png")}
          style={styles.smallIcon}
        />
      </View>

      <Text style={styles.label}>Cardholder name</Text>
      <TextInput
        placeholder="Christie Doe"
        style={styles.inputFull}
      />

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Expiry date</Text>
          <TextInput
            placeholder="06 / 2024"
            style={styles.inputFull}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>CVV / CVC</Text>
          <TextInput
            placeholder="915"
            style={styles.inputFull}
          />
        </View>
      </View>
      <Text style={styles.note}>We will send you an order details to your email after the successful payment</Text>
      <TouchableOpacity
        style={styles.payBtn}
        onPress={() => navigation.navigate("Success")}
      >
        <Image
          source={require("./assets/key.png")}
          style={styles.lock}
        />
        <Text style={styles.payText}>Pay for the order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },

  // tab
  screenOptions: {
    headerShown: false,
    tabBarShowLabel: false,
    tabBarStyle: {
      position: "absolute",
      height: 90,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: 20,
      border: "none",
      shadowColor: "#999696",
      shadowOffset: {
        width: 0,
        height: -90,
      },
      shadowOpacity: 0.3,
      shadowRadius: 15,

    },
  },

  //splash screen
  splashContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#f9efef"
  },
  splashImage: {
    width: 250,
    height: 250
  },

  splashTitle: {
    fontSize: 24,
    fontWeight: "600",
    marginTop: 20
  },

  splashText: {
    textAlign: "center",
    color: "gray",
    marginTop: 20
  },


  //cart
  backCart: {
    backgroundColor: "#f4eadc",
    padding: 10,
    borderRadius: 5,
    height: 40,
    width: 40,
    top: 10,
    justifyContent: "center",
    alignItems: "center"
  },

  Cartcontainer: {
    flex: 1,
    backgroundColor: "#fefefe",
    padding: 20
  },

  cartTitle: {
    fontSize: 22,
    fontWeight: "500",
    marginTop: 50,
    marginBottom: 20
  },

  cartItem: {
    flexDirection: "row",
    backgroundColor: "#f6f6f6",
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: "center"
  },

  cartImage: {
    width: 60,
    height: 60,
    borderRadius: 10
  },

  brand: {
    color: "gray",
    fontSize: 12
  },

  name: {
    fontSize: 16,
    fontWeight: "500"
  },

  priceCart: {
    color: "#f08a5d",
    marginTop: 5,
    fontSize: 16
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5
  },

  qtyBtn: {
    fontSize: 18,
    paddingHorizontal: 10,
    color: "#f08a5d"
  },

  qtyText: {
    fontSize: 16
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20
  },

  totalText: {
    fontSize: 18,
    fontWeight: "600"
  },

  totalPrice: {
    fontSize: 18,
    color: "#f08a5d"
  },

  checkoutBtn: {
    backgroundColor: "#f08a5d",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 20,
  },

  //payment screen
  Paycontainer: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    marginTop: 15,
    marginLeft: -20,
    marginRight: -20,
    borderRadius: 25,
    paddingTop: 20,
    paddingBottom: 50,
    paddingLeft: 20,
    paddingRight: 20,
    shadowColor: "#cae4d8af",
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 1.9,
    shadowRadius: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold"
  },

  price: {
    color: "#25D482",
    fontWeight: "bold",
    fontSize: 18
  },

  tax: {
    fontSize: 12,
    color: "#999"
  },
  backPay: {
    backgroundColor: "#e5f6ea",
    padding: 10,
    borderRadius: 10,
    height: 40,
    width: 40,
    top: 10,
    justifyContent: "center",
    alignItems: "center"
  },

  paymentType: {
    flexDirection: "row",
    marginTop: -20,
    width: "95%",
    alignSelf: "center",

  },

  creditBtn: {
    flex: 1,
    backgroundColor: "#25D482",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    paddingTop: 18,
    paddingBottom: 18,
  },

  appleBtn: {
    flex: 1,
    backgroundColor: "#f3efef",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    FontWeight: "bold"
  },

  creditText: {
    color: "white",
    marginLeft: 8,
    fontWeight: "bold"
  },

  appleText: {
    marginLeft: 8
  },

  label: {
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 6
  },

  inputBox: {
    backgroundColor: "#f6f6f6",
    borderRadius: 10,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center"
  },

  input: {
    flex: 1,
    padding: 15
  },

  inputFull: {
    backgroundColor: "#f6f6f6",
    borderRadius: 10,
    padding: 15,
  },

  smallIcon: {
    width: 18,
    height: 18,
    marginLeft: 5
  },

  icon: {
    width: 20,
    height: 20
  },

  row: {
    flexDirection: "row",
    gap: 20
  },

  note: {
    textAlign: "center",
    fontSize: 14,
    color: "#a9a6a6",
    marginTop: 30
  },

  payText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 8,
    fontSize: 18
  },

  lock: {
    width: 18,
    height: 18
  },

  payBtn: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: "#25D482",
    padding: 25,
    margin: 10,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },

  //success screen
  successContainer1: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20
  },
  successContainer2: {
    alignItems: "center",
  },

  backSuccess: {
    backgroundColor: "#e5ecf6",
    padding: 10,
    borderRadius: 5,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center"
  },

  successImage: {
    width: 220,
    height: 220,
    resizeMode: "contain",
    marginTop: 40
  },

  successTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 20
  },

  successText: {
    textAlign: "center",
    color: "#777",
    marginTop: 10,
    paddingHorizontal: 40,
    lineHeight: 20
  },

  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20
  },

  detailsText: {
    color: "#5A6CEA",
    fontSize: 16,
    marginRight: 5
  },

  downloadBtn: {
    marginTop: 40,
    width: "85%",
    backgroundColor: "#5A6CEA",
    padding: 18,
    borderRadius: 30,
    alignItems: "center"
  },

  downloadText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold"
  },

  //home screen
  headerHome: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  title: {
    marginTop: 30,
    fontSize: 22,
    fontWeight: "600"
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20
  },

  card: {
    width: "46%",
    height: 200,
    backgroundColor: "#f8f8f8",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center"
  },

  cardTitle: {
    fontSize: 18,
    marginTop: 15
  },

  cardSub: {
    color: "gray",
    marginTop: 5
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  icon1: {
    width: 70,
    height: 70,
    backgroundColor: "#bebee7",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center"
  },
  icon2: {
    width: 70,
    height: 70,
    backgroundColor: "#f0d1b2",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center"
  },
  icon3: {
    width: 70,
    height: 70,
    backgroundColor: "#bee7d9",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center"
  },
  icon4: {
    width: 70,
    height: 70,
    backgroundColor: "#bedce7",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center"
  },

  icon: {
    width: 30,
    height: 30
  },

  //scan screen
  container2: {
    flex: 1,
    backgroundColor: "#F4E8DB",
    alignItems: "center"
  },

  scanFrame: {
    position: "absolute",
    marginTop: 100,
    width: 300,
    height: 450,
    resizeMode: "contain"
  },

  bottomCard: {
    position: "absolute",
    bottom: 100,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    width: "75%",
    justifyContent: "space-between",

    shadowColor: "#9f4c04",        // ✅ đúng
    shadowOffset: {
      width: 0,                 // ✅ luôn để 0 cho đẹp
      height: 10,               // ✅ đổ xuống dưới
    },
    shadowOpacity: 0.25,        // ✅ từ 0 → 1
    shadowRadius: 20,           // ✅ blur lớn = mềm

    elevation: 15,
  },

  smallImage: {
    width: 50,
    height: 50,
    borderRadius: 10
  },
  backScan: {
    position: "absolute",
    left: 20,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    zIndex: 10,
    justifyContent: "center",
    alignItems: "center",
    top: 50
  },
  plus: {
    width: 40,
    height: 40,
    backgroundColor: "#2d1aa9",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  imageWrapper: {
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
    bottom: 50,
  },

  product: {
    width: "100%",
    height: "65%",
  },

  overlay1: {
    position: "absolute",
    width: "100%",
    height: "55%",
    resizeMode: "contain"
  },

  overlay2: {
    position: "absolute",
    width: "70%",
    height: "94%",
    top: 150,
    resizeMode: "contain"
  },
});