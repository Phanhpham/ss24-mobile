import React from "react";
import { ScrollView } from "react-native";
import {
  Box,
  VStack,
  HStack,
  Text,
  Input,
  Icon,
  Pressable,
} from "@gluestack-ui/themed";
import {
  Search,
  QrCode,
  ShoppingBag,
  Home,
  Smile,
  HomeFill,
  Banknote,
  Phone,
  DollarSign,
  Grid,
  Gift,
  AppWindow,
  User,
} from "@gluestack-ui/icons";

const utilities = [
  { label: "Shop", icon: ShoppingBag },
  { label: "Home & Car", icon: HomeFill },
  { label: "Sticker", icon: Smile },
  { label: "eGovernment", icon: AppWindow },
  { label: "Ví ZaloPay", icon: Banknote },
  { label: "Nạp tiền ĐT", icon: Phone },
  { label: "Trả Hóa Đơn", icon: DollarSign },
  { label: "Fiza", icon: Grid },
  { label: "Tích lũy", icon: Gift },
  { label: "Mini Apps", icon: Grid },
];

const lotteryData = [
  { city: "Đà Lạt", result: "440765" },
  { city: "Tiền Giang", result: "864379" },
  { city: "Kiên Giang", result: "556519" },
];

function UtilitiesSection() {
  return (
    <Box bg="white" borderRadius={8} mx={8} mt={16} p={12}>
      <Text fontWeight="bold" fontSize={16} mb={12}>
        Tiện ích cho bạn
      </Text>
      <VStack space={12}>
        {[0, 1, 2].map((row) => (
          <HStack key={row} justifyContent="space-between" mb={8}>
            {utilities.slice(row * 4, row * 4 + 4).map((item, idx) => (
              <VStack alignItems="center" key={idx}>
                <Box bg="#F3F4F6" p={12} borderRadius={999}>
                  <Icon as={item.icon} color="#FF6464" size="lg" />
                </Box>
                <Text fontSize={13} mt={4} center>
                  {item.label}
                </Text>
              </VStack>
            ))}
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}

function LotterySection() {
  return (
    <Box bg="white" borderRadius={8} mx={8} mt={16} p={8}>
      <HStack alignItems="center" mb={8}>
        <Icon as={Gift} color="#FF8A00" size="sm" mr={8} />
        <Text fontWeight="bold">Dò vé số</Text>
        <Text color="#888" ml={8}>
          . Miền Nam
        </Text>
      </HStack>
      <Box bg="#FFF7E0" borderRadius={8} p={12} mt={4}>
        <Text color="#FF8A00" fontWeight="bold" fontSize={15} mb={8}>
          🔥 Xem chi tiết kết quả hôm nay &gt;
        </Text>
        {lotteryData.map((item, i) => (
          <HStack key={i} justifyContent="space-between" mt={8}>
            <Text fontWeight={"600"}>{item.city}</Text>
            <Text color="#FF1A1A" fontWeight="bold">
              {item.result}
            </Text>
          </HStack>
        ))}
        <HStack justifyContent="space-between" mt={16}>
          <Text color="#888">Dò kết quả xổ số hằng ngày</Text>
          <Pressable>
            <Text color="#FF8A00" fontWeight="bold">
              Dò ngay &gt;
            </Text>
          </Pressable>
        </HStack>
      </Box>
    </Box>
  );
}

function FoodSection() {
  return (
    <Box bg="white" borderRadius={8} mx={8} mt={16} pb={16} p={8}>
      <Text fontWeight="bold" fontSize={16} mb={12}>
        Món ngon gần bạn trên Zalo Connect
      </Text>
      <Input
        placeholder="Mật ong"
        bg="#F3F4F6"
        borderRadius={8}
        px={12}
        mb={8}
      />
      <HStack justifyContent="space-around" mt={8}>
        <VStack alignItems="center">
          <Box bg="#E8F2FF" p={12} borderRadius={999}>
            <Icon as={User} color="#0696F4" />
          </Box>
          <Text fontSize={12} mt={4}>
            Gần bạn
          </Text>
        </VStack>
        <VStack alignItems="center">
          <Box bg="#E8F2FF" p={12} borderRadius={999}>
            <Icon as={ShoppingBag} color="#0696F4" />
          </Box>
          <Text fontSize={12} mt={4}>
            Thực phẩm
          </Text>
        </VStack>
        <VStack alignItems="center">
          <Box bg="#E8F2FF" p={12} borderRadius={999}>
            <Icon as={Gift} color="#0696F4" />
          </Box>
          <Text fontSize={12} mt={4}>
            Đồ ăn vặt
          </Text>
        </VStack>
        <VStack alignItems="center">
          <Box bg="#E8F2FF" p={12} borderRadius={999}>
            <Icon as={AppWindow} color="#0696F4" />
          </Box>
          <Text fontSize={12} mt={4}>
            Đặc sản
          </Text>
        </VStack>
      </HStack>
    </Box>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#EB2227" }}>
      {/* Thanh tìm kiếm trên cùng */}
      <Box
        bg="#06A7F4"
        px={16}
        py={16}
        flexDirection="row"
        alignItems="center"
        borderTopRadius={8}
      >
        <Icon as={Search} color="white" mr={8} />
        <Input
          flex={1}
          bg="white"
          placeholder="Tìm kiếm"
          borderRadius={8}
          px={12}
          height={36}
        />
        <Icon as={QrCode} color="white" ml={16} />
      </Box>
      <UtilitiesSection />
      <LotterySection />
      <FoodSection />
      <Box h={60} />
    </ScrollView>
  );
}
