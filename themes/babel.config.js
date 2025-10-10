moodule.export = function(api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            "nativewind/babel",
            "react-native-reanimated/plugin"
        ]
    }
}