import { View, Text, TouchableOpacity, Modal, Animated, useWindowDimensions, FlatList } from "react-native";
import React, { useCallback, useRef, useState } from "react";
import { MoreVertical } from "lucide-react-native";

export interface DropdownItem {
  key: string;
  label: string;
  disabled?: boolean;
  divider?: boolean;
  icon?: React.ReactNode;
  danger?: boolean;
}

export interface DropdownProps {
  items: DropdownItem[];
  onSelect?: (item: DropdownItem) => void;
  align?: "start" | "end";
  dotColor?: string;
  triggerSize?: number;
  icon?: React.ReactNode;
}

export default function Dropdown({
  items,
  onSelect,
  align = "start",
  dotColor,
  triggerSize,
  icon,
}: DropdownProps) {
  const [open, setOpen] = useState(false);

  const [layout, setLayout] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const [openUp, setOpenUp] = useState(false);

  const buttonRef = useRef<React.ComponentRef<typeof View>>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-6)).current;

  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  // ─── Constants ────────────────────────────────────────────────────────────

  const MENU_WIDTH = 180;

  const ITEM_HEIGHT = 44;

  const DIVIDER_HEIGHT = 9;

  const MENU_PADDING = 8;

  const menuHeight =
    MENU_PADDING +
    items.reduce((total, item) => {
      return total + (item.divider ? DIVIDER_HEIGHT : ITEM_HEIGHT);
    }, 0);

  // ─── Open Menu ────────────────────────────────────────────────────────────

  const openMenu = useCallback(() => {
    buttonRef.current?.measureInWindow((x: any, y: any, width: any, height: any) => {
      const spaceBelow = screenHeight - (y + height);
      const spaceAbove = y;

      /*
       * Decide direction BEFORE opening modal.
       */
      const shouldOpenUp =
        spaceBelow < menuHeight + 10 && spaceAbove >= menuHeight + 10;

      setLayout({
        x,
        y,
        width,
        height,
      });

      setOpenUp(shouldOpenUp);

      /*
       * Important:
       * Set animation starting position here,
       * after we know the direction.
       */
      slideAnim.setValue(shouldOpenUp ? 6 : -6);

      fadeAnim.setValue(0);

      /*
       * Only open modal AFTER position is calculated.
       */
      setOpen(true);

      requestAnimationFrame(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          }),

          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 150,
            useNativeDriver: true,
          }),
        ]).start();
      });
    });
  }, [screenHeight, menuHeight, fadeAnim, slideAnim]);

  // ─── Close Menu ───────────────────────────────────────────────────────────

  const closeMenu = useCallback(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),

      Animated.timing(slideAnim, {
        toValue: openUp ? 6 : -6,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setOpen(false);
    });
  }, [fadeAnim, slideAnim, openUp]);

  // ─── Select ───────────────────────────────────────────────────────────────

  const handleSelect = (item: DropdownItem) => {
    if (item.disabled || item.divider) {
      return;
    }

    onSelect?.(item);

    closeMenu();
  };

  // ─── Horizontal Position ─────────────────────────────────────────────────

  const horizontalPadding = 8;

  let menuLeft =
    align === "end" ? layout.x + layout.width - MENU_WIDTH : layout.x;

  // Prevent menu from going outside screen
  menuLeft = Math.max(
    horizontalPadding,
    Math.min(menuLeft, screenWidth - MENU_WIDTH - horizontalPadding),
  );

  // ─── Vertical Position ───────────────────────────────────────────────────

  const menuTop = openUp
    ? layout.y - menuHeight - 4
    : layout.y + layout.height + 4;

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <View>
      {/* Trigger */}
      <View ref={buttonRef} collapsable={false}>
        <TouchableOpacity
          onPress={open ? closeMenu : openMenu}
          activeOpacity={0.6}
          className={icon ? "" : "p-1"}
        >
          {icon ? icon : <MoreVertical size={16} color={dotColor} />}
        </TouchableOpacity>
      </View>

      {/* Dropdown */}
      <Modal
        visible={open}
        transparent
        animationType="none"
        onRequestClose={closeMenu}
      >
        {/* Backdrop */}
        <TouchableOpacity
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
          activeOpacity={1}
          onPress={closeMenu}
        />

        {/* Menu */}
        <Animated.View
          style={{
            position: "absolute",

            top: menuTop,
            left: menuLeft,

            width: MENU_WIDTH,

            opacity: fadeAnim,

            transform: [
              {
                translateY: slideAnim,
              },
            ],

            backgroundColor: "#fff",

            borderRadius: 6,

            borderWidth: 1,
            borderColor: "#e5e7eb",

            paddingVertical: 4,

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 4,
            },
            shadowOpacity: 0.12,
            shadowRadius: 8,

            elevation: 8,
          }}
        >
          <FlatList
            data={items}
            keyExtractor={(item) => item.key}
            scrollEnabled={false}
            renderItem={({ item }) => {
              // Divider
              if (item.divider) {
                return (
                  <View
                    style={{
                      height: 1,
                      backgroundColor: "#e5e7eb",
                      marginVertical: 4,
                    }}
                  />
                );
              }

              const isDisabled = !!item.disabled;
              const isDanger = !!item.danger;

              return (
                <TouchableOpacity
                  onPress={() => handleSelect(item)}
                  disabled={isDisabled}
                  activeOpacity={0.7}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",

                    minHeight: ITEM_HEIGHT,

                    paddingHorizontal: 16,
                    paddingVertical: 10,
                  }}
                >
                  {/* Icon */}
                  {item.icon && (
                    <View
                      style={{
                        width: 18,
                        marginRight: 10,
                        alignItems: "center",
                      }}
                    >
                      {item.icon}
                    </View>
                  )}

                  {/* Label */}
                  <Text
                    style={{
                      fontSize: 14,

                      color: isDisabled
                        ? "#9ca3af"
                        : isDanger
                          ? "#dc2626"
                          : "#1f2937",

                      opacity: isDisabled ? 0.6 : 1,
                    }}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </Animated.View>
      </Modal>
    </View>
  );
}
