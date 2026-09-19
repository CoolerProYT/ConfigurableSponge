package com.coolerpromc.configurablesponge.config;

import com.coolerpromc.configurablesponge.Constants;
import com.coolerpromc.coolerconfig.config.*;

public class ModCommonConfig {
    public static ConfigSpec CONFIG;

    public static ConfigValue<Integer> SPONGE_MAX_DEPTH;
    public static ConfigValue<Integer> SPONGE_MAX_COUNT;

    public static void init() {
        ConfigBuilder builder = ConfigSpec.builder(Constants.MODID, ConfigFormat.TOML).side(ConfigSide.COMMON).comment("Configurable Sponge configuration.");

        SPONGE_MAX_DEPTH = builder.defineInt("sponge.maxDepth", 6, 1, Integer.MAX_VALUE, "Max depth of a sponge will search for water.");
        SPONGE_MAX_COUNT = builder.defineInt("sponge.maxCount", 64, 1, Integer.MAX_VALUE, "Max amount of water a sponge can absorb.");

        CONFIG = builder.watchForChanges().build();
    }

    public static int maxDepth(){
        return SPONGE_MAX_DEPTH.get();
    }

    public static int maxCount(){
        return SPONGE_MAX_COUNT.get();
    }
}
