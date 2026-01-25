import React, { act, useRef } from "react";
import { Animated, FlatList, StyleSheet } from "react-native";
import { GameModeCard, SNAP_INTERVAL } from "./GameModeCard";

type GameModeCarouselProps = {
  gameModes: any[];
  onChangeGameMode: (index: number) => void;
  activeGameModeIndex: number;
};

export const GameModeCarousel: React.FC<GameModeCarouselProps> = ({
  gameModes,
  onChangeGameMode,
  activeGameModeIndex,
}) => {
  const DATA = [{ id: "left-spacer" }, ...gameModes, { id: "right-spacer" }];
  const scrollX = useRef(new Animated.Value(0)).current;

  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      const index = viewableItems[0].index;
      if (index !== null && index !== undefined) {
        const realIndex = index - 1;
        if (realIndex >= 0 && realIndex < gameModes.length) {
          onChangeGameMode(realIndex);
        }
      }
    }
  }).current;

  const viewConfigRef = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const renderItem = ({ item, index }: any) => {
    return (
      <GameModeCard
        item={item}
        index={index}
        isActive={activeGameModeIndex == index - 1}
        scrollX={scrollX}
        onPress={() => {}}
      />
    );
  };

  return (
    <Animated.FlatList
      ref={flatListRef}
      data={DATA}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      snapToInterval={SNAP_INTERVAL}
      decelerationRate="fast"
      bounces={true}
      onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: true })}
      scrollEventThrottle={16}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewConfigRef}
      contentContainerStyle={{ alignItems: "center" }}
    />
  );
};
