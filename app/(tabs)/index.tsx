import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const Tab = createBottomTabNavigator();

const fitur = [
  {id : '1', name : 'Transfer', icon : 'swap-horizontal-outline', color : '#007aff'},
  {id : '2', name : 'E-Wallet', icon : 'wallet-outline', color : '#ff9500'},
  {id : '3', name : 'Pembayaran', icon : 'card-outline', color : '#ff3b30'},
  {id : '4', name : 'Pembelian', icon : 'cart-outline', color : '#34c759'},
  {id : '5', name : 'Investasi', icon : 'analytics-outline', color : '#5856d6'},
  {id : '6', name : 'Life Goals', icon : 'star-outline', color : '#ffcc00'},
  {id : '7', name : 'Digital Loan', icon : 'cash-outline', color : '#4cd964'},
  {id : '8', name : 'My Credit Card', icon : 'card-outline', color : '#ff2d55'},
];


const Home  = () => {
  return (
    <View style ={gaya.kontainer} >
      <View style ={gaya.marginlogo}>
        <Text style ={gaya.logotext}>Logo</Text>
        <View style ={gaya.margintextheader}>
          <Pressable onPress={() => alert("Icon ")}>

          <Ionicons name="home-outline" size={18} color={"#ff9500"}/>
          </Pressable>

          <Pressable onPress={() => alert("Icon ")}>
          <Ionicons name="home-outline" size={18} color={"#ff9500"} style ={gaya.marginicon}/>
          </Pressable>
        </View>
      </View>
      <View style ={gaya.header}>
        <View style ={gaya.kontainerprofile}>
          <Ionicons name="person" size={16} color={"#ffff"}/>
        </View>
        <View style ={gaya.panel}>
          <Text style={gaya.Textwelcome}>Selamat Datang</Text>
          <Text style={gaya.Textwelcome}>User</Text>
        </View>
        
      </View>

      <View style={gaya.infoakun}>
        <View style={gaya.margininfo}>
          <Text style={gaya.balancetext}>Rp</Text>
          <Text style={gaya.balancetext}>********</Text>
          <Ionicons name="ellipsis-vertical-outline" size={20} color={"#ffff"} style={gaya.balancetext}/>
        </View>
        <View style={gaya.margininfo}>
        <Text style={gaya.numberakun}>2288</Text> 
        <Ionicons name="copy-outline" size={20} color={"#ffff"} style={gaya.numberakun}/>
        </View>
        <Text style={gaya.typeakun}>Taplus Muda</Text>

        <View style={gaya.infoakunrow}>
          <Ionicons name="chevron-down-outline" size={20} color={"#ffff"} style={gaya.infoicon}/>
        </View>
      </View>

      <View style={gaya.menualign}>
        <TouchableOpacity style={gaya.menu}>
          <Text style={gaya.menutext}>Point</Text>
          <Text style={gaya.menupoint}>12.800</Text>
        </TouchableOpacity>

        <TouchableOpacity style={gaya.aturmenubox}>
          <Ionicons name="pencil-outline" size={16} color={"#ff9500"}/>
          <Text style={gaya.aturmenutext}>Atur Menu</Text>
        </TouchableOpacity>
      </View>
     <FlatList 
      data={fitur}
      renderItem={({ item }) => (
        <View style={gaya.fiturkontainer}>
          <TouchableOpacity style={[gaya.fituritem ,gaya.shadowbox, { backgroundColor: item.color }]}>
            <Ionicons name={item.icon as any} size={32} color="#FFFFFF" />

          </TouchableOpacity>
          <Text style={gaya.fiturtext}>{item.name}</Text>
        </View>
      )}
      keyExtractor={(item) => item.id}
      numColumns={4}
      columnWrapperStyle={gaya.fiturrow}/>
    </View>

  );
};
export default function Index() {
  return (
      
      <Tab.Navigator screenOptions = {{ tabBarShowLabel: true, tabBarLabelStyle : {fontSize : 12}}}>
        <Tab.Screen

        name=" Home "
        component={Home}
        options={{
          headerShown : false,
          tabBarIcon: ({ color, size,  }) => <Ionicons name="home-outline" size={ size } color={ color }/>,
          tabBarLabel: 'Home'
        }}
        />
        <Tab.Screen
        name="Riwayat"
        component={Home}
        options={{
          headerShown : false,
          tabBarIcon: ({ color, size}) => <Ionicons name="home-outline" size={ size } color={ color } />,
          tabBarLabel : 'Riwayat'
        }}
        />

        <Tab.Screen 
        name="Favorit"
        component={Home}
        options={{
          headerShown : false,
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={ size } color={ color } />,
          tabBarLabel : 'Favorit'
        }}
        />
        <Tab.Screen 
        name="Pengaturan"
        component={Home}
        options={{
          headerShown : false,
          tabBarIcon: ({ size, color }) => <Ionicons name="home-outline" size={ size } color={ color } />,
          tabBarLabel : 'Pengaturan'
        }}
        />

      </Tab.Navigator>

  );
}

const gaya = StyleSheet.create ({
 kontainer : {
  flex : 1,
  padding : 16,
  backgroundColor : '#ffff',
 },

 header : {
  flexDirection : 'row',
  alignItems : 'center',
  marginBottom : 16,
 },

 Profile : {
  width : 40,
  height : 40,
  borderRadius : 20,
  marginRight : 8,
 },
 panel: {
  flexDirection : 'column',
  marginLeft : 8
 },

 kontainerprofile : {
  backgroundColor : '#808080',
  width : 40,
  height : 40,
  borderRadius : 35,
  padding : 8,
  alignItems : 'center',
  justifyContent : 'center'
 },

 fiturkontainer : {
  alignItems : 'center',
  marginBottom : 16,
  width : 90
 },

 marginlogo : {
  flexDirection : 'row',
  justifyContent : 'space-between',
  padding : 12,
 },

 margintextheader : {
  flexDirection : 'row',
  alignItems : 'center',
  padding : 8,
 },

 margininfo : {
  flexDirection : 'row',
 },

 Textwelcome : {
  fontSize : 18,
  fontWeight : 'bold',
  color : '#333333'
 },

 infoakun : {
  backgroundColor : '#007aff',
  justifyContent : 'space-between',
  borderRadius : 8,
  padding : 16,
  marginBottom : 16,
  position : 'relative'
  
 },

 infoakunrow : {
  alignItems : 'flex-end',
  justifyContent : 'center',
  marginBottom : 12,
 },

 infoicon : {
  bottom : 20,
  right : 8,
  position : 'absolute',
  alignSelf : 'center'
 },

 marginicon : {
  marginLeft : 8
 },

 menu: {
  flexDirection : 'row',
  right : 20,
  alignItems : 'center',
  paddingHorizontal : 12,
  paddingVertical : 8,
  borderWidth : 2,
  borderColor : '#007aff',
  borderRadius : 20,

 },

 menualign : {
  flexDirection : 'row',
  justifyContent : 'space-between',
  padding : 16
 },

 menutext : {
  color : '#007aff',
  fontWeight : 'bold',
  marginRight : 4
 },

 logotext : {
  color : '#007aff',
  fontSize : 40,
  fontWeight : 'bold',
  marginRight : 4,
 },

 menupoint : {
  color : '#4444',
  fontWeight : 'bold'
 },

 aturmenubox : {
  flexDirection : 'row',
  alignItems : 'center',
  paddingHorizontal : 12,
  paddingVertical : 8,
  borderWidth : 2,
  borderColor : '#ff9500',
  borderRadius : 20,
 },

 aturmenutext : {
  color : '#ff9500',
  fontWeight : 'bold',
  marginLeft : 4
 },

 balancetext : {
  fontSize : 24,
  color : '#ffff',
  fontWeight : '400',
  marginRight : 12
 },

 numberakun : {
  fontSize : 16,
  color : '#ffff',
  fontWeight : '400',
  marginTop : 8,
  marginRight : 12
 },

 typeakun : {
  fontSize : 14,
  marginTop : 8,
  fontWeight : '400',
  color : '#ffff'
 },

 fiturrow : {
  justifyContent : 'space-between',
  marginBottom : 16
 },

 fituritem : {
  width : 90,
  height : 90,
  borderRadius : 20,
  justifyContent : 'center',
  alignItems : 'center'
 },

 shadowbox : {
  shadowColor : '#333',
  shadowOffset : {
    height : 2,
    width : 4,
  },
  shadowRadius : 8,
  shadowOpacity : 0.50

 },

 fiturtext : {
  fontSize : 14,
  fontWeight : 'bold',
  color : '#007aff',
  textAlign : 'center',
  marginTop : 4,
 }
})
