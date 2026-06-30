import { notifications } from "@mantine/notifications";
import { IconCheck, IconX, IconInfoCircle } from "@tabler/icons-react";
import React from "react";

const basicConfig = {
  autoClose: 1500,
  withBorder: true,
  radius: "md"
};

export const toast = {
    success: (message: string) => {
        notifications.show({
            ...basicConfig,
            color: "green",
            message: message,
            icon: React.createElement(IconCheck, { size: 18 }),
        });
    },

    error: (message: string) => {
        notifications.show({
            ...basicConfig,
            color: "red",
            message: message,
            icon: React.createElement(IconX, { size: 18 }),
        });
    },
    
    info: (message: string) => {
        notifications.show({
            ...basicConfig,
            color: "blue",
            message: message,
            icon: React.createElement(IconInfoCircle, { size: 18 }),
        });
    }
};