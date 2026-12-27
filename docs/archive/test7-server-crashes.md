# 复核 test7 航空学测试服的重复崩溃

2026-12-26 至 27 日，一台自行加入航空学的专用服留下 47 份报告。优先检查向打包机输出包裹的溜槽。17 份方块异常都来自主世界同一位置。尚未取得该包裹的原始数据，无法确定哪个模组写入了越界内容。

## 本地复核

在仓库根目录运行以下命令，最后一个参数指向报告目录的本地副本。

```sh
node --test scripts/summarize-crashes.test.mjs
node scripts/summarize-crashes.mjs ./crash-reports
```

脚本只读当前目录内以标准时间命名的 server 和 fml 文本报告。检查 JSON 的 counts 合计与文件数是否一致，另查 other 项。timeline 使用文件名中的服务器时间。若紧邻前一份非看门狗报告且相隔 1–90 秒，脚本标出秒差，便于回查同一进程的日志。90 秒是筛查窗口。两次报告之间可能发生重启，时间接近本身无法证明因果关系。

## 样本与证据

| 服务器时间 | 分类 | 份数 | 识别依据 |
| --- | --- | ---: | --- |
| 12 月 26 日 15:35:31 | thrusters-connected | 1 | Gadgets and Gizmos 2.2.4 内嵌的 createthrusters 要求 create_connected ≥ 1.2.0，实际为 1.1.14 |
| 17:43:07–18:12:02 | init-unknown | 7 | MinecraftServer.runServer 抛出 `Failed to initialize server`，报告没有更深的异常。需查对应启动日志中的首个失败点 |
| 19:20:00、19:23:00、19:28:08 | carry-on-aero | 3 | CarryOnAeroCompat 1.1.1 的 PickupHandlerMixin 中 `CarryOnAeroCompat$distanceTo` 注入 0/1，扫描到 0 个目标。Carry On 文件版本为 2.2.6.13 |
| 19:21:01、19:24:01、19:29:09 | watchdog | 3 | 每次距上条注入异常 61 秒 |
| 12 月 27 日 20:33:46–22:00:12 | chute-package | 17 | 同一向下的 create:chute，全部出现 `Slot 9 not in valid range - [0,9)` |
| 20:34:48–21:56:27 | watchdog | 16 | 前 16 份溜槽异常后各有一份，间隔 61–74 秒 |

最后一轮 latest.log 在 21:59:30 出现 Done，22:00:12 记录槽位异常、FATAL 和 Stopping server。此后仍有代理统计和连接错误，到 22:25:59 未见下一次 Done。监控应分开检查进程存活、游戏服务可用和停服退出。19 份 Watching Server 报告中均未找到名为 `"Server thread"` 的线程，无法据此确认死锁位置。不要直接把 47 份报告当成 47 次独立停机。

## 首要复现路径

环境为 Minecraft 1.21.1、NeoForge 21.1.251、Java 21.0.12.1、Create 6.0.10、Additional Logistics 1.4.5、Deployer API 0.1.3、Aeronautics 1.3.3、Sable 2.0.6。调用顺序如下。

```text
ChuteBlockEntity.handleDownwardOutput
  → PackagerItemHandler.insertItem (deployer$insertItem)
  → PackagerBlockEntity.unwrapBox:370
  → PackageItem.getContents:220
  → ItemHelper.fillItemStackHandler:322
  → ItemStackHandler.setStackInSlot → validateSlotIndex:171
```

读取包裹内容时尝试写入索引 9，目标仅接受 0–8。这里的槽位属于解包过程中填充的容器。报告没有证明溜槽本身有十个槽位。多个附属修改过这条路径，Mixin 列表及 Sable 页眉不能单独用于归责。

1. 在隔离副本保留故障溜槽、下游打包机及包裹组件，记录物品、数量、槽位与生成方式。避免直接在原存档删方块或清空容器。
2. 在同一环境分别测试空包裹、正常 9 槽包裹和故障样本。对比直接投入与溜槽向下输出，记录模拟插入和实际插入结果。
3. 用干净的 test7 新世界重建最小物流链，再逐项加入实验组件。缺少物品注册时停止该组比较。不要用删模组后的原存档做对照。
4. 验收时正常包裹应正确拆出，异常包裹应保留或安全退回。核对物品守恒、区块重载、重启及正常停服，确认无新增异常。另在隔离服触发 Carry On 拾取路径检查注入，单独验证依赖组合。

## 版本边界

[标准 test7](../../pack/pack.toml) 的发布范围见 [#355](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/pull/355)。[#94](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/pull/94) 和 [#353](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/pull/353) 涉及航空学接入。#353 描述的 Aeronautics 1.3.0 和 Sable 2.0.3 与本样本不同。CarryOnAeroCompat 1.1.1 在 27 日最后一份模组清单中已缺席，AeronauticsCompat 1.1.3 仍在，两者应分开排查。完整标准包尚未验证，精简环境结果见下文。

## 12 月 27 日补丁验证

### 打包机入口

[生成器](../../scripts/package-guard/PackageGuard.java) 给 Create 6.0.10 的 PackagerItemHandler.insertItem 增加前置条件。NeoForge 的 ItemContainerContents.getSlots() 超过 9 时，模拟和实际插入都返回原栈。正常情况仍执行原方法。该保护只覆盖打包机物品接口。故障包裹会堵住上游，需另行隔离，不能据此认定其他开包方式安全。支持扩容的第三方包裹也可能被拒收。

从仓库根目录执行，S 指向已安装 NeoForge 21.1.251 的隔离目录，HOTAI 和 CREATE 指向对应原始 JAR。Java 21，Hotai 2.0，ASM 9.10.1。默认只验证，需要重建才在 PackageGuard 命令末尾加 `--generate`。更换 Create 时先移除旧差分并重新验证，上游修复后删除补丁。

```sh
out=$(mktemp -d)
cp="$out:$HOTAI:$(find "$S/libraries" \( -name 'asm*-9.10.1.jar' -o -name 'modlauncher-11.0.5.jar' -o -name 'slf4j-api-2.0.9.jar' \) | paste -sd : -)"
javac -cp "$cp" -d "$out" scripts/package-guard/*.java
java -cp "$cp" PackageGuard "$CREATE"
java -cp "$cp" Replay "$CREATE"
bash devtool.sh refresh
grep PackagerItemHandler.badiff index.toml
```

补丁路径为 `hotai/com/simibubi/create/content/logistics/packager/PackagerItemHandler.badiff`。日志确认 `[Hotai/]: Patched class: com/simibubi/create/content/logistics/packager/PackagerItemHandler`。隔离服仅加载 Create、Hotai、Deployer API 0.1.3 和 Additional Logistics 1.4.5 及内嵌依赖。以下命令只在一次性新世界运行，未打补丁的对照服会崩溃。

```text
forceload add 0 0
setblock 5 99 5 minecraft:chest
setblock 5 100 5 create:packager[facing=up]
setblock 5 101 5 create:chute[facing=down]{Item:{id:"create:cardboard_package_10x8",count:1,components:{"create:package_contents":[{slot:9,item:{id:"minecraft:diamond",count:7}}]}},ItemPosition:0.5f}
setblock 7 99 5 minecraft:chest
setblock 7 100 5 create:packager[facing=up]
setblock 7 101 5 create:chute[facing=down]{Item:{id:"create:cardboard_package_10x8",count:1,components:{"create:package_contents":[{slot:8,item:{id:"minecraft:diamond",count:7}}]}},ItemPosition:0.5f}
```

待物流运行后，在 reload 前后及保存重启后各查一次。

```text
data get block 5 101 5 Item
data get block 5 99 5 Items
data get block 7 101 5 Item
data get block 7 99 5 Items
```

对照服在 slot 9 复现 ChuteBlockEntity.handleDownwardOutput:379 和相同越界。补丁服三次均为原包裹内 7 颗钻石、空箱、空溜槽、箱内 7 颗钻石。两次 stop 正常退出。精简服缺少 ComputerCraft 和 Numismatics，出现相关配方和数据映射错误，另有平坦世界参数告警。未验证完整整合包或原存档。

### 可选的 Carry On 兼容处理

仅适用于额外安装 [CarryOnAeroCompat 1.1.1](https://modrinth.com/mod/carryon-aeronautics-compat) 的环境。Carry On 2.2.6.13 已在 isInDistance 使用 ServerPlayer.distanceToSqr，canCarryGeneral 内没有原重定向要求的 Vec3.distanceTo。以下工具校验两份输入的 SHA-256，输出新文件，仅取消已失效的 PickupHandlerMixin 注册。保留黑名单和 Carry On 自身距离检查。**这会停用附属提供的距离修正，移动结构上的拾取能力未经验证。**

```sh
java scripts/carry-compat/BuildCarryCompat.java "$CARRY_ON" "$COMPAT" "$OUT/compat-local.jar"
```

在隔离副本中用输出替换原兼容 JAR，备份放在 mods 外，勿同时加载两份。还原时换回原版。标准包无需执行。测试在 ServerStartedEvent 主动加载 tschipp.carryon.common.carry.PickupHandler，原组合报 InjectionError，替换后成功加载，list 有响应且 stop 正常退出。该测试未加入航空学，存在未注册黑名单条目及认证公钥请求失败日志。两组故障对照均能退出，尚不能复现原服进程残留，未引入强制结束进程或关闭看门狗的逻辑。
