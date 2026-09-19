package com.coolerpromc.configurablesponge.mixin;

import com.coolerpromc.configurablesponge.config.ModCommonConfig;
import net.minecraft.world.level.block.SpongeBlock;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.Constant;
import org.spongepowered.asm.mixin.injection.ModifyConstant;

@Mixin(SpongeBlock.class)
public abstract class SpongeBlockMixin {
    @ModifyConstant(method = "removeWaterBreadthFirstSearch", constant = @Constant(intValue = 6))
    private int modifyMaxDepth(int original) {
        return ModCommonConfig.maxDepth();
    }

    @ModifyConstant(method = "removeWaterBreadthFirstSearch", constant = @Constant(intValue = 65))
    private int modifyMaxCount(int original) {
        return ModCommonConfig.maxCount();
    }
}
