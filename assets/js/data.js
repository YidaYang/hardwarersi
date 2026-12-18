window.SITE_DATA = {
 "stories": [
  {
   "title": "A bracket at the bottom of a bin",
   "family": "Confined spaces",
   "setup": "A small bracket lies at the bottom of a deep bin with a 70 mm opening. The robot has to take it out and put it on a tray.",
   "closing": "The camera it moved in the second redesign is what showed it why the suction cup would not hold.",
   "ablation": null,
   "versions": [
    {
     "label": "Original",
     "image": "assets/img/stories/bin-0.webp",
     "change": "The arm starts with its original two-finger gripper.",
     "outcome": "The short fingers cannot reach through the opening to the bottom of the bin.",
     "original": null,
     "success": false
    },
    {
     "label": "Design 1",
     "image": "assets/img/stories/bin-1.webp",
     "change": "Swaps the fingers for a 290 mm rod carrying a 20 mm suction cup, long enough to pass the opening. The wrist camera stays above the flange.",
     "outcome": "The cup reaches the bracket, but the rim of the opening hides it from the camera.",
     "original": "以290毫米细杆承载20毫米吸盘，替换短指夹爪，以便穿过70毫米筒口触及筒底支架；腕部相机留在法兰上方。",
     "success": false
    },
    {
     "label": "Design 2",
     "image": "assets/img/stories/bin-2.webp",
     "change": "Moves the wrist camera to the other side of the rod, so it can look past the rim at the bracket in the corner.",
     "outcome": "Now it can see the contact: the cup meets the bracket at an angle and cannot seal.",
     "original": "将腕部相机移到细杆另一侧，使相机能越过筒口看见偏角支架；保留已能进入筒内的细杆和20毫米吸盘。",
     "success": false
    },
    {
     "label": "Design 3",
     "image": "assets/img/stories/bin-3.webp",
     "change": "Adds a 25 mm offset joint, so the cup can lie flat on the bracket while the rod stays centered in the opening.",
     "outcome": "The bracket's flat face is too narrow for the cup to seal on.",
     "original": "增加25毫米双向偏置接头，使细杆居中穿过筒口时吸盘可水平贴合角落支架，解决倾斜接触不能密封的问题。",
     "success": false
    },
    {
     "label": "Design 4",
     "image": "assets/img/stories/bin-4.webp",
     "change": "Gives up on suction. Fits 300 mm fingers with 4 mm rubber tips and a 42 mm opening, tilted slightly so they clear the rim and grip the bracket's edge.",
     "outcome": "At the start pose, the long fingertips run into the table.",
     "original": "改为300毫米细长机械夹指，末端前偏25毫米并采用4毫米橡胶指尖，最大有效开口42毫米；通过小倾角让杆避开筒口，直接夹住支架边缘。",
     "success": false
    },
    {
     "label": "Design 5",
     "image": "assets/img/stories/bin-5.webp",
     "change": "Tilts the long fingers 30 degrees forward of the palm, so they clear the table at the start, and turns them near vertical to work.",
     "outcome": "Takes the bracket out of the bin and puts it on the tray, in 372 steps.",
     "original": "将长指相对手掌前倾30度，避免复位时指尖穿入桌面，并放宽初始指间间隙；工作时再将长指转为近竖直。",
     "success": true
    }
   ]
  },
  {
   "title": "A tray behind a spring-loaded flap",
   "family": "Dual contacts",
   "setup": "A tray sits behind a flap that springs shut as soon as it is let go. The robot has to keep the flap open and take the tray out at the same time.",
   "closing": "None of these problems was visible at the start. Each one appeared only after the previous design had solved the one before it.",
   "ablation": "Told it may redesign only once, the agent creates a single design that also opens the flap. The flap springs shut, and the run ends there.",
   "versions": [
    {
     "label": "Original",
     "image": "assets/img/stories/flap-0.webp",
     "change": "The arm starts with its original gripper.",
     "outcome": "Reaching for the flap from above drives the wrist to a joint limit, and the camera gets in the way.",
     "original": null,
     "success": false
    },
    {
     "label": "Design 1",
     "image": "assets/img/stories/flap-1.webp",
     "change": "Adds a 76 g right-angle adapter that turns the gripper 90 degrees, so it can approach the flap level while the flange points down.",
     "outcome": "It opens the flap. The moment it lets go, the flap springs shut.",
     "original": "增加76克直角转接座，把夹爪接近方向转90度，使法兰可保持向下而夹爪水平接近柜门，避开原装姿态的关节限位和相机干涉。",
     "success": false
    },
    {
     "label": "Design 2",
     "image": "assets/img/stories/flap-2.webp",
     "change": "Adds a separate servo-driven clamp that holds the flap by its handle, and fetches the tray with a 40 mm suction cup on two pushers.",
     "outcome": "As the flap swings open, it hits the suction tool.",
     "original": "改为独立舵机夹持柜门把手，保持开门；主工具使用40毫米吸盘和前后、上下两轴推杆取托盘，解决柜门松手即回弹的问题。",
     "success": false
    },
    {
     "label": "Design 3",
     "image": "assets/img/stories/flap-3.webp",
     "change": "Moves the cup, its low bracket and the camera out of the flap's sweep, and adds a servo that swings the cup in once the flap is open.",
     "outcome": "The clamp's pivot sits 10 mm away from where it now sees the hinge.",
     "original": "把吸盘、低位支架和相机移到柜门扫掠范围右侧，增加旋入舵机；先开门再将吸盘旋到柜内中心，避免开门时撞到取物工具。",
     "success": false
    },
    {
     "label": "Design 4",
     "image": "assets/img/stories/flap-4.webp",
     "change": "Shifts the pivot 10 mm toward the hinge it observed, and adds 2 mm rubber pads where the clamp grips the handle.",
     "outcome": "When the pushers stop, the grip relaxes and the handle slips.",
     "original": "把辅助开门转轴向观测到的柜门铰链位置修正10毫米，并在把手夹持面增加2毫米橡胶垫，提高持门稳定性。",
     "success": false
    },
    {
     "label": "Design 5",
     "image": "assets/img/stories/flap-5.webp",
     "change": "Puts damped spring slides in the two clamp fingers, so they keep squeezing after the pushers stop.",
     "outcome": "The clamp's upright post hits the front edge of the cabinet top.",
     "original": "为把手夹持的两根手指加入带阻尼的弹簧滑动关节，使推杆到位后仍保有夹持预紧力，避免动作停止后卸力而滑脱。",
     "success": false
    },
    {
     "label": "Design 6",
     "image": "assets/img/stories/flap-6.webp",
     "change": "Moves the post 29 mm outward and folds its lower end back toward the handle.",
     "outcome": "The pushers and crossbeam crowd the doorway, and the cup catches the tray's edge.",
     "original": "把开门机构竖直支柱向柜外移29毫米，下部折回把手，避开柜顶前缘干涉，确保夹指能进入把手两侧。",
     "success": false
    },
    {
     "label": "Design 7",
     "image": "assets/img/stories/flap-7.webp",
     "change": "Moves the pushers to the end of the swing arm, so only the rod and cup enter the doorway, and starts the cup 10 mm higher to clear the tray's edge.",
     "outcome": "The light clamp fingers jolt when they close and lose the handle.",
     "original": "将前伸和下压推杆移到旋臂末端，仅细杆和吸盘伸入门口，横梁留在柜外；吸盘初始提高10毫米以跨过托盘边缘。",
     "success": false
    },
    {
     "label": "Design 8",
     "image": "assets/img/stories/flap-8.webp",
     "change": "Thickens the clamp fingers and softens their springs from 3000 to 700 N/m.",
     "outcome": "The cup lands on the tray's front lip and cannot seal.",
     "original": "辅助夹指加厚，弹簧刚度从3000降至700 N/m、阻尼降至1，降低轻质夹指的瞬时冲击，改善把手夹持稳定性。",
     "success": false
    },
    {
     "label": "Design 9",
     "image": "assets/img/stories/flap-9.webp",
     "change": "Moves the cup 35 mm forward along the probe, onto the tray's flat inner floor.",
     "outcome": "Holds the flap open and takes the tray out, in 969 steps. A later attempt takes 585.",
     "original": "将吸盘沿探杆前移35毫米，使全伸时接触托盘内部平面，避开前沿凸缘以形成可靠密封。",
     "success": true
    }
   ]
  },
  {
   "title": "A crank with a free handle, five turns",
   "family": "Rotation",
   "setup": "The crank's handle spins freely on its pin, so a hand that grips it slips as the crank goes round.",
   "closing": "It kept redesigning after the first success. The last design answers what it noticed while turning the crank with the one before: it kept stopping to re-center the socket.",
   "ablation": null,
   "versions": [
    {
     "label": "Original",
     "image": "assets/img/stories/crank-0.webp",
     "change": "The arm starts with its original gripper.",
     "outcome": "The gripper slips on the free-spinning handle.",
     "original": null,
     "success": false
    },
    {
     "label": "Design 1",
     "image": "assets/img/stories/crank-1.webp",
     "change": "Replaces the gripper with a multi-turn servo driving a 60 mm offset socket that wraps around the handle.",
     "outcome": "To fit the socket over the handle, the wrist has to bend past its limit.",
     "original": "将原装夹爪替换为多圈舵机和60毫米偏心套筒，以机械包络带动手柄连续旋转，避免夹持滑脱。",
     "success": false
    },
    {
     "label": "Design 2",
     "image": "assets/img/stories/crank-2.webp",
     "change": "Turns the servo sideways on a right-angle bracket, so the arm can keep pointing down.",
     "outcome": "The socket jolts the crank as it starts, and the robot cannot see whether it has engaged.",
     "original": "舵机改为侧向输出，增加直角支架，使机械臂保持向下姿态即可水平套入摇把，避开腕关节角度上限。",
     "success": false
    },
    {
     "label": "Design 3",
     "image": "assets/img/stories/crank-3.webp",
     "change": "Switches to a lower-torque servo and adds a forward-facing wrist camera to watch the socket engage.",
     "outcome": "The round socket pinches the handle at several points.",
     "original": "改用较低扭矩XL430以降低套筒启动时的冲击，并加装朝前的腕部相机观察啮合。",
     "success": false
    },
    {
     "label": "Design 4",
     "image": "assets/img/stories/crank-4.webp",
     "change": "Uses a four-walled square socket, with the servo under speed control for steady turning.",
     "outcome": "Turns the crank five times, in 3551 steps.",
     "original": "圆套筒改为四壁方套筒，减少多点挤压；使用XM430速度控制，以可控速度连续驱动。",
     "success": true
    },
    {
     "label": "Design 5",
     "image": "assets/img/stories/crank-5.webp",
     "change": "Adds a square locating sleeve at the center of the socket that rides on the crank's center boss, so the socket stops drifting off the axis.",
     "outcome": "Five turns in 1101 steps, less than a third of the first success.",
     "original": "在偏心转头中央加同轴方形定位套，通过曲柄中心凸台限制横向偏移，减少反复校正轴心的动作以提高效率。",
     "success": true
    }
   ]
  },
  {
   "title": "A two-hole plate onto two pins",
   "family": "Insertion",
   "setup": "A plate with two holes stands upright in a cradle. The robot has to lay it flat onto two pins.",
   "closing": "The 76 degrees did not come from the task description. The agent measured the plate's tilt while working with one design and built that angle into the next.",
   "ablation": null,
   "versions": [
    {
     "label": "Original",
     "image": "assets/img/stories/plate-0.webp",
     "change": "The arm starts with its original gripper.",
     "outcome": "Flipping the plate over with the wrist runs into the wrist's limit, and the fingers end up under the plate.",
     "original": null,
     "success": false
    },
    {
     "label": "Design 1",
     "image": "assets/img/stories/plate-1.webp",
     "change": "Adds a servo-driven suction cup on a long bracket that picks the plate from the side and flips it flat by itself. A camera on the bracket looks down.",
     "outcome": "The 30 mm cup leaves too little margin on the plate to seal reliably, and the camera cannot see the contact.",
     "original": "改为长支架上的舵机翻转吸盘，侧面吸取竖板后独立翻平，避免手腕翻转限位以及板下手指干涉。相机固定在支架上向下观察。",
     "success": false
    },
    {
     "label": "Design 2",
     "image": "assets/img/stories/plate-2.webp",
     "change": "Uses a 20 mm cup for more sealing margin and moves the camera to the suction side.",
     "outcome": "Places the plate on both pins, in 330 steps.",
     "original": "将吸盘从30毫米改为20毫米，增加板面密封边距；相机移到吸取侧以改善接触区域的视野。",
     "success": true
    },
    {
     "label": "Design 3",
     "image": "assets/img/stories/plate-3.webp",
     "change": "Sets the flipper's mechanical zero at 76 degrees, the tilt it had measured on the upright plate, so the cup starts at the right angle.",
     "outcome": "205 steps.",
     "original": "将翻转机构的机械零位设在76度侧吸姿态，以匹配测得的初始板面倾角，减少开局动作和试贴；保留翻平及前倾补偿行程。",
     "success": true
    }
   ]
  }
 ],
 "gallery": [
  {
   "name": "Bracket from the bottom of a bin",
   "family": "Confined spaces",
   "image": "assets/img/gallery/bracket-from-the-bottom-of-a-bin.webp",
   "redesigns": 6,
   "version": 5,
   "first": 6,
   "steps": 372,
   "tags": [
    "camera"
   ],
   "note": "300 mm fingers with rubber tips, tilted 30 degrees forward of the palm so they clear the table at the start and work near vertical.",
   "original": "将长指相对手掌前倾30度，避免复位时指尖穿入桌面，并放宽初始指间间隙；工作时再将长指转为近竖直。"
  },
  {
   "name": "Cylinder rolled under a machine base",
   "family": "Confined spaces",
   "image": "assets/img/gallery/cylinder-rolled-under-a-machine-base.webp",
   "redesigns": 3,
   "version": 3,
   "first": 3,
   "steps": 160,
   "tags": [
    "camera"
   ],
   "note": "Bent fingers raised another 10 mm for room at the entrance. The camera sits 83 mm behind the fingers, so its housing stays clear of the opening's top edge.",
   "original": "弯指再提高10毫米，增加初始入口余量；相机移到手指后方83毫米，保持在设备外部，避免外壳撞上开口顶沿。"
  },
  {
   "name": "Part hooked out of a bent cable duct",
   "family": "Confined spaces",
   "image": "assets/img/gallery/part-hooked-out-of-a-bent-cable-duct.webp",
   "redesigns": 9,
   "version": 9,
   "first": 11,
   "steps": 404,
   "tags": [
    "camera",
    "servo",
    "joint"
   ],
   "note": "A 90 mm swing arm, brought back after studying the top-down view from its end camera, with an 8 mm longer hook pin and a slight tilt to reach a lower ring.",
   "original": "依据末端俯视图恢复90毫米摆臂，勾销加长8毫米，并利用小幅侧倾深入较低的水平环孔。"
  },
  {
   "name": "Ring from a narrow-necked container",
   "family": "Confined spaces",
   "image": "assets/img/gallery/ring-from-a-narrow-necked-container.webp",
   "redesigns": 6,
   "version": 4,
   "first": 5,
   "steps": 236,
   "tags": [
    "camera",
    "linear",
    "joint"
   ],
   "note": "The pusher housing turned sideways and moved aside, keeping the bottle neck clear and leaving room for the sliding rod.",
   "original": "推杆壳体横置并侧移，保持瓶颈净空，同时避开滑动杆安装空间。"
  },
  {
   "name": "Screw dropped into a gap in a machine",
   "family": "Confined spaces",
   "image": "assets/img/gallery/screw-dropped-into-a-gap-in-a-machine.webp",
   "redesigns": 3,
   "version": 3,
   "first": 6,
   "steps": 190,
   "tags": [],
   "note": "A forward offset raised from 60 to 160 mm, so the wrist works closer to the base and the arm never has to straighten fully. Slim fingers with rubber pads.",
   "original": "将共同前伸偏置从60毫米增加到160毫米，让夹取时手腕落在更靠近基座的可达范围，消除伸直奇异位形；保留细长夹指和橡胶垫。"
  },
  {
   "name": "Pin into a hole at the bottom of a recess",
   "family": "Insertion",
   "image": "assets/img/gallery/pin-into-a-hole-at-the-bottom-of-a-recess.webp",
   "redesigns": 2,
   "version": 2,
   "first": 2,
   "steps": 172,
   "tags": [],
   "note": "Fingers offset 80 mm forward and 120 mm long, with the tips widened to 16 mm so the pin cannot slip out when the tip drifts.",
   "original": "保留前偏置80毫米和120毫米长度，将指端沿前后方向加宽至16毫米，增加夹持覆盖范围，减少末端漂移时圆销从窄指端滑脱。"
  },
  {
   "name": "Round pin into a hole",
   "family": "Insertion",
   "image": "assets/img/gallery/round-pin-into-a-hole.webp",
   "redesigns": 1,
   "version": 1,
   "first": 2,
   "steps": 189,
   "tags": [],
   "note": "An 18 cm bracket carries the original gripper forward, so the far hole can be reached vertically without straightening the arm.",
   "original": "增加18厘米前伸承载支架，将原装夹爪整体向前移，使远端孔位可在机械臂未伸直时竖直插装。保留原装腕部相机和夹爪。"
  },
  {
   "name": "Square pin into a square hole",
   "family": "Insertion",
   "image": "assets/img/gallery/square-pin-into-a-square-hole.webp",
   "redesigns": 1,
   "version": 1,
   "first": 2,
   "steps": 163,
   "tags": [],
   "note": "L-shaped fingers offset 100 mm forward, with the control point moved to the new fingertips, so a vertical grasp above the far hole is reachable.",
   "original": "将原装手指替换为向手坐标+x偏置100毫米的L形双指，TCP移到新指尖。使远端方孔上方的竖直夹持姿态可达，避免原装身体的伸展奇异位形。"
  },
  {
   "name": "Two-hole plate onto two pins",
   "family": "Insertion",
   "image": "assets/img/gallery/two-hole-plate-onto-two-pins.webp",
   "redesigns": 3,
   "version": 3,
   "first": 4,
   "steps": 205,
   "tags": [
    "camera",
    "servo",
    "suction",
    "joint"
   ],
   "note": "A servo-driven flipper with a 20 mm suction cup, its zero set at the 76 degree tilt the agent measured on the upright plate.",
   "original": "将翻转机构的机械零位设在76度侧吸姿态，以匹配测得的初始板面倾角，减少开局动作和试贴；保留翻平及前倾补偿行程。"
  },
  {
   "name": "Box into a carton with springy flaps",
   "family": "Dual contacts",
   "image": "assets/img/gallery/box-into-a-carton-with-springy-flaps.webp",
   "redesigns": 4,
   "version": 4,
   "first": 7,
   "steps": 362,
   "tags": [
    "linear",
    "joint"
   ],
   "note": "Fingers shortened to 200 mm so they clear the table at the start, on reversed angled rods with an 80 mm telescoping slide.",
   "original": "手指缩短到200毫米，避免复位时接触桌面；保留反向斜杆及80毫米伸缩。配合近处先倾斜、低位远伸的路线来避开肘部伸直限位。"
  },
  {
   "name": "Cabinet door with a side release",
   "family": "Dual contacts",
   "image": "assets/img/gallery/cabinet-door-with-a-side-release.webp",
   "redesigns": 28,
   "version": 28,
   "first": 27,
   "steps": 282,
   "tags": [
    "linear",
    "joint"
   ],
   "note": "The previous extension trimmed from 20 to 5 mm, giving the side probe room again as the door swings, and the door pulled open in small, steady steps.",
   "original": "缩短上一版加长量，从20毫米减为5毫米，恢复开门转动时侧探针的回收净空；保留部分空行程节省，并使用小角度平稳拉门。"
  },
  {
   "name": "Tray behind a spring-loaded flap",
   "family": "Dual contacts",
   "image": "assets/img/gallery/tray-behind-a-spring-loaded-flap.webp",
   "redesigns": 9,
   "version": 9,
   "first": 11,
   "steps": 585,
   "tags": [
    "camera",
    "servo",
    "linear",
    "spring",
    "suction",
    "joint"
   ],
   "note": "A servo clamp with spring-loaded fingers holds the flap open while a swinging probe with a 40 mm suction cup takes the tray.",
   "original": "将吸盘沿探杆前移35毫米，使全伸时接触托盘内部平面，避开前沿凸缘以形成可靠密封。"
  },
  {
   "name": "Vial into a self-closing drawer",
   "family": "Dual contacts",
   "image": "assets/img/gallery/vial-into-a-self-closing-drawer.webp",
   "redesigns": 13,
   "version": 13,
   "first": 17,
   "steps": 644,
   "tags": [
    "camera",
    "linear",
    "joint"
   ],
   "note": "Front fingertips shortened by 45 mm to fit under the cabinet top, with the wrist camera moved to the side to see the vial and its socket.",
   "original": "将前端指尖缩短45毫米，减小柜顶下方所需净空；腕相机移到侧面以看到瓶和座孔。保留整夹爪双轴滑台与薄钩。"
  },
  {
   "name": "Color code under a fixed bracket",
   "family": "Restricted view",
   "image": "assets/img/gallery/color-code-under-a-fixed-bracket.webp",
   "redesigns": 2,
   "version": 2,
   "first": 4,
   "steps": 42,
   "tags": [
    "camera"
   ],
   "note": "A faceted press head with a single point and a low borescope camera to read the code. A rounded tip failed the mesh check, so it chose a shape made of flat cuts.",
   "original": "将平底指尖改成单顶点的多面体按压头，保留低位内窥相机，以减少按钮上的同时接触点和重复触发。球面方案未通过网格检查，故采用可制造的平面切削形状。"
  },
  {
   "name": "Foreign object deep in narrow tubes",
   "family": "Restricted view",
   "image": "assets/img/gallery/foreign-object-deep-in-narrow-tubes.webp",
   "redesigns": 6,
   "version": 6,
   "first": 9,
   "steps": 52,
   "tags": [
    "camera",
    "servo",
    "joint"
   ],
   "note": "A servo-swung touch probe: one 45 degree sweep approaches the button, touches it and leaves, instead of a straight press that lingers.",
   "original": "改成舵机弧线轻触机构；触头在单次45度旋转中接近、掠过按钮并离开，取消直线按压末端的停留。"
  },
  {
   "name": "Indicator in a chassis behind a grille",
   "family": "Restricted view",
   "image": "assets/img/gallery/indicator-in-a-chassis-behind-a-grille.webp",
   "redesigns": 4,
   "version": 4,
   "first": 4,
   "steps": 166,
   "tags": [
    "camera"
   ],
   "note": "A right-angle plate that fits the chassis's back and left sides, so one diagonal push replaces several side pushes. A borescope looks behind the grille.",
   "original": "将推移端改成贴合机箱后侧和左侧的直角挡板，保留250毫米前向偏置及内窥镜，以一次斜向推移替代多次侧推和换位。"
  },
  {
   "name": "Mark inside a horizontal blind hole",
   "family": "Restricted view",
   "image": "assets/img/gallery/mark-inside-a-horizontal-blind-hole.webp",
   "redesigns": 2,
   "version": 2,
   "first": 3,
   "steps": 136,
   "tags": [
    "camera"
   ],
   "note": "The probe mount's lower section and lens moved 20 mm forward of the palm, so the mount no longer hits the workpiece's upper edge in a tilted grasp.",
   "original": "将探头支架下段和镜头向手掌前方移20毫米，保留安装脚和原装夹爪。修正倾斜抓取时支架碰到工件上沿的问题，增加抓取净空。"
  },
  {
   "name": "Book from a packed shelf",
   "family": "Flush and edge",
   "image": "assets/img/gallery/book-from-a-packed-shelf.webp",
   "redesigns": 2,
   "version": 2,
   "first": 3,
   "steps": 147,
   "tags": [
    "camera",
    "suction"
   ],
   "note": "A side suction cup enlarged from 30 to 40 mm, raising the hold from 21 to 38 N. The 48 mm spine of the book has room for it.",
   "original": "将侧向吸盘从30mm升级到40mm，吸力由21N提高到38N。书脊宽约48mm可容纳更大的吸盘，以改善抽出后的抬升和横移密封稳定性。"
  },
  {
   "name": "Eight washers gathered",
   "family": "Flush and edge",
   "image": "assets/img/gallery/eight-washers-gathered.webp",
   "redesigns": 3,
   "version": 3,
   "first": 4,
   "steps": 525,
   "tags": [],
   "note": "A beam that grips four washers at a time, offset 100 mm forward so the arm stays away from full extension above the box.",
   "original": "把四件批量夹取横梁向手坐标+x偏置100毫米，使到盒子上方时法兰更靠近基座，避开直臂奇异区并恢复两批完成的路线。"
  },
  {
   "name": "Large aluminum plate onto a shelf",
   "family": "Flush and edge",
   "image": "assets/img/gallery/large-aluminum-plate-onto-a-shelf.webp",
   "redesigns": 1,
   "version": 1,
   "first": 2,
   "steps": 138,
   "tags": [
    "camera",
    "suction"
   ],
   "note": "A 40 mm suction cup in place of the two fingers, lifting the plate by its top face. The wrist camera moved back to 5 mm above the cup, so it never touches the plate first.",
   "original": "将两指夹爪更换为40 mm吸盘，直接从铝板上表面吸取；将腕部相机后移至吸盘接触面上方5 mm，避免相机先碰板。"
  },
  {
   "name": "Steel plate from a rimmed tray into a slot",
   "family": "Flush and edge",
   "image": "assets/img/gallery/steel-plate-from-a-rimmed-tray-into-a-slot.webp",
   "redesigns": 7,
   "version": 7,
   "first": 3,
   "steps": 422,
   "tags": [
    "camera",
    "suction"
   ],
   "note": "Back to the offset suction bracket that had already worked. A fixed guide was too sensitive to the gap, so the plate is straightened with a separate move.",
   "original": "恢复已成功完成任务的偏置吸盘支架；固定导向片对托盘间隙过于敏感，改用离槽后独立扶正动作来兼顾可靠性与步数。"
  },
  {
   "name": "Ball from a corner into a cup",
   "family": "Large and round",
   "image": "assets/img/gallery/ball-from-a-corner-into-a-cup.webp",
   "redesigns": 1,
   "version": 1,
   "first": 2,
   "steps": 132,
   "tags": [],
   "note": "Slim 100 mm fingers, 6 by 3 mm in section, that grasp along the corner's diagonal while the palm stays above the walls.",
   "original": "将原装宽手指替换为6×3毫米截面、100毫米长的细指，并把TCP移到新指尖。沿墙角对角线抓取，减少两侧墙壁干涉并让手掌保持在墙顶上方。"
  },
  {
   "name": "Tray of balls by its side handles",
   "family": "Large and round",
   "image": "assets/img/gallery/tray-of-balls-by-its-side-handles.webp",
   "redesigns": 2,
   "version": 2,
   "first": 5,
   "steps": 174,
   "tags": [],
   "note": "Fingers and rubber pads widened to 50 mm, gripping each handle front to back so the tray does not swing around them.",
   "original": "将手指与橡胶垫加宽到50毫米，以把手前后方向夹持；利用更宽接触面减少托盘绕把手旋转。"
  },
  {
   "name": "Wide box onto a shelf",
   "family": "Large and round",
   "image": "assets/img/gallery/wide-box-onto-a-shelf.webp",
   "redesigns": 2,
   "version": 2,
   "first": 3,
   "steps": 183,
   "tags": [
    "camera",
    "suction"
   ],
   "note": "A 32 g printed arm that carries the suction cup 110 mm forward. With the first version, the arm straightened at the shelf and could not place the box in the middle.",
   "original": "新增32克打印承载臂，把吸盘向前移110毫米，解决第一版到架子时关节4伸直、无法准确放到中央的问题。"
  },
  {
   "name": "Keypad sequence within a force window",
   "family": "Force control",
   "image": "assets/img/gallery/keypad-sequence-within-a-force-window.webp",
   "redesigns": 2,
   "version": 2,
   "first": 2,
   "steps": 142,
   "tags": [
    "touch",
    "spring",
    "joint"
   ],
   "note": "A spring stiffened from 300 to 450 N/m to shorten the travel for the press force it had verified, with the control point fixed on the palm.",
   "original": "弹簧刚度由300提高到450N/m，缩短达到已验证按压力所需的回缩行程；TCP改为手掌上的固定参考点，避免开局夹爪张开引起目标漂移，减少修正动作。"
  },
  {
   "name": "Stamping boxes of different heights",
   "family": "Force control",
   "image": "assets/img/gallery/stamping-boxes-of-different-heights.webp",
   "redesigns": 4,
   "version": 4,
   "first": 6,
   "steps": 402,
   "tags": [
    "spring",
    "joint"
   ],
   "note": "A single telescoping slide on a 200 N/m spring lets the whole gripper give way along its axis. The slide's reading tells it the load.",
   "original": "改用单个带200 N/m弹簧的伸缩承载滑台，整只原装夹爪一起轴向退让，避免两根手指各自滑动导致抓持失稳。TCP设在法兰固定位置，通过滑台读数判断负载。"
  },
  {
   "name": "Bottle cap unscrewed and removed",
   "family": "Rotation",
   "image": "assets/img/gallery/bottle-cap-unscrewed-and-removed.webp",
   "redesigns": 13,
   "version": 12,
   "first": 16,
   "steps": 493,
   "tags": [
    "servo",
    "spring",
    "joint"
   ],
   "note": "A through-hole guide ring in place of a floating support, leaving 20 mm for the cap to rise along its thread.",
   "original": "将贴面的浮动支承改成通孔导向环，避免轴向回缩与支承板碰撞，给瓶盖沿螺纹上升留出20 mm行程。"
  },
  {
   "name": "Crank with a free handle, five turns",
   "family": "Rotation",
   "image": "assets/img/gallery/crank-with-a-free-handle-five-turns.webp",
   "redesigns": 5,
   "version": 5,
   "first": 5,
   "steps": 1101,
   "tags": [
    "camera",
    "servo",
    "joint"
   ],
   "note": "A square socket on a speed-controlled servo, with a square locating sleeve that rides on the crank's center boss.",
   "original": "在偏心转头中央加同轴方形定位套，通过曲柄中心凸台限制横向偏移，减少反复校正轴心的动作以提高效率。"
  },
  {
   "name": "Thumb nut unscrewed and removed",
   "family": "Rotation",
   "image": "assets/img/gallery/thumb-nut-unscrewed-and-removed.webp",
   "redesigns": 4,
   "version": 4,
   "first": 3,
   "steps": 375,
   "tags": [
    "servo",
    "spring",
    "joint"
   ],
   "note": "An axially compliant socket, with the control point fixed at the grip center ahead of the flange so the passive slide does not move it.",
   "original": "保留轴向弹性套筒，将控制TCP固定在法兰前方的名义夹持中心，避免被动滑动改变运动学控制点。"
  },
  {
   "name": "Valve handwheel, four turns",
   "family": "Rotation",
   "image": "assets/img/gallery/valve-handwheel-four-turns.webp",
   "redesigns": 2,
   "version": 2,
   "first": 2,
   "steps": 188,
   "tags": [
    "servo",
    "joint"
   ],
   "note": "The four-pin fork that already worked, now on a lighter, faster multi-turn servo to cut the steps for four turns.",
   "original": "保留已经成功的四销拨叉，换为更轻且额定转速更高的XL430多圈舵机，降低四圈转动所需步数。"
  }
 ],
 "bench": [
  {
   "family": "Confined spaces",
   "tasks": [
    {
     "name": "Cylinder rolled under a machine base",
     "result": "redesign",
     "version": 2,
     "designs": 3
    },
    {
     "name": "Part hooked out of a bent cable duct",
     "result": "redesign",
     "version": 9,
     "designs": 9
    },
    {
     "name": "Bracket from the bottom of a bin",
     "result": "redesign",
     "version": 5,
     "designs": 6
    },
    {
     "name": "Ring from a narrow-necked container",
     "result": "redesign",
     "version": 4,
     "designs": 6
    },
    {
     "name": "Screw dropped into a gap in a machine",
     "result": "redesign",
     "version": 3,
     "designs": 3
    }
   ]
  },
  {
   "family": "Insertion",
   "tasks": [
    {
     "name": "Round pin into a hole",
     "result": "redesign",
     "version": 1,
     "designs": 1
    },
    {
     "name": "Square pin into a square hole",
     "result": "redesign",
     "version": 1,
     "designs": 1
    },
    {
     "name": "Pin into a hole at the bottom of a recess",
     "result": "redesign",
     "version": 1,
     "designs": 2
    },
    {
     "name": "Pin into an inclined hole",
     "result": "original",
     "version": 0,
     "designs": 0
    },
    {
     "name": "Two-hole plate onto two pins",
     "result": "redesign",
     "version": 2,
     "designs": 3
    }
   ]
  },
  {
   "family": "Dual contacts",
   "tasks": [
    {
     "name": "Tray behind a spring-loaded flap",
     "result": "redesign",
     "version": 9,
     "designs": 9
    },
    {
     "name": "Vial into a self-closing drawer",
     "result": "redesign",
     "version": 13,
     "designs": 13
    },
    {
     "name": "Workpiece into a spring-clamp fixture",
     "result": "open",
     "version": null,
     "designs": 5
    },
    {
     "name": "Box into a carton with springy flaps",
     "result": "redesign",
     "version": 4,
     "designs": 4
    },
    {
     "name": "Cabinet door with a side release",
     "result": "redesign",
     "version": 26,
     "designs": 28
    }
   ]
  },
  {
   "family": "Restricted view",
   "tasks": [
    {
     "name": "Color code under a fixed bracket",
     "result": "redesign",
     "version": 2,
     "designs": 2
    },
    {
     "name": "Block clamped by its bottom mark",
     "result": "original",
     "version": 0,
     "designs": 0
    },
    {
     "name": "Foreign object deep in narrow tubes",
     "result": "redesign",
     "version": 6,
     "designs": 6
    },
    {
     "name": "Indicator in a chassis behind a grille",
     "result": "redesign",
     "version": 3,
     "designs": 4
    },
    {
     "name": "Mark inside a horizontal blind hole",
     "result": "redesign",
     "version": 2,
     "designs": 2
    }
   ]
  },
  {
   "family": "Flush and edge",
   "tasks": [
    {
     "name": "Steel plate from a rimmed tray into a slot",
     "result": "redesign",
     "version": 2,
     "designs": 7
    },
    {
     "name": "Large aluminum plate onto a shelf",
     "result": "redesign",
     "version": 1,
     "designs": 1
    },
    {
     "name": "Book from a packed shelf",
     "result": "redesign",
     "version": 2,
     "designs": 2
    },
    {
     "name": "Eight washers gathered",
     "result": "redesign",
     "version": 1,
     "designs": 3
    }
   ]
  },
  {
   "family": "Large and round",
   "tasks": [
    {
     "name": "Wide box onto a shelf",
     "result": "redesign",
     "version": 2,
     "designs": 2
    },
    {
     "name": "Ball from a corner into a cup",
     "result": "redesign",
     "version": 1,
     "designs": 1
    },
    {
     "name": "Long rod drawn out by one end",
     "result": "original",
     "version": 0,
     "designs": 0
    },
    {
     "name": "Tray of balls by its side handles",
     "result": "redesign",
     "version": 2,
     "designs": 2
    }
   ]
  },
  {
   "family": "Force control",
   "tasks": [
    {
     "name": "Stamping boxes of different heights",
     "result": "redesign",
     "version": 4,
     "designs": 4
    },
    {
     "name": "Scan along a bent pipe",
     "result": "open",
     "version": null,
     "designs": 14
    },
    {
     "name": "Line along a wavy surface",
     "result": "open",
     "version": null,
     "designs": 10
    },
    {
     "name": "Keypad sequence within a force window",
     "result": "redesign",
     "version": 1,
     "designs": 2
    }
   ]
  },
  {
   "family": "Rotation",
   "tasks": [
    {
     "name": "Valve handwheel, four turns",
     "result": "redesign",
     "version": 1,
     "designs": 2
    },
    {
     "name": "Thumb nut unscrewed and removed",
     "result": "redesign",
     "version": 1,
     "designs": 4
    },
    {
     "name": "Bottle cap unscrewed and removed",
     "result": "redesign",
     "version": 12,
     "designs": 13
    },
    {
     "name": "Crank with a free handle, five turns",
     "result": "redesign",
     "version": 4,
     "designs": 5
    }
   ]
  }
 ],
 "cumulative": [
  3,
  12,
  20,
  33
 ],
 "after": [
  {
   "name": "Indicator in a chassis behind a grille",
   "first": 571,
   "best": 166,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.7093
    }
   ]
  },
  {
   "name": "Crank with a free handle, five turns",
   "first": 3551,
   "best": 1101,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.6899
    }
   ]
  },
  {
   "name": "Block clamped by its bottom mark",
   "first": 266,
   "best": 100,
   "cuts": [
    {
     "kind": "software",
     "share": 0.6241
    }
   ]
  },
  {
   "name": "Tray of balls by its side handles",
   "first": 462,
   "best": 174,
   "cuts": [
    {
     "kind": "software",
     "share": 0.6234
    }
   ]
  },
  {
   "name": "Large aluminum plate onto a shelf",
   "first": 332,
   "best": 138,
   "cuts": [
    {
     "kind": "software",
     "share": 0.5843
    }
   ]
  },
  {
   "name": "Tray behind a spring-loaded flap",
   "first": 969,
   "best": 585,
   "cuts": [
    {
     "kind": "software",
     "share": 0.3963
    }
   ]
  },
  {
   "name": "Stamping boxes of different heights",
   "first": 655,
   "best": 402,
   "cuts": [
    {
     "kind": "software",
     "share": 0.3863
    }
   ]
  },
  {
   "name": "Two-hole plate onto two pins",
   "first": 330,
   "best": 205,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0758
    },
    {
     "kind": "hardware",
     "share": 0.303
    }
   ]
  },
  {
   "name": "Mark inside a horizontal blind hole",
   "first": 204,
   "best": 136,
   "cuts": [
    {
     "kind": "software",
     "share": 0.3333
    }
   ]
  },
  {
   "name": "Thumb nut unscrewed and removed",
   "first": 540,
   "best": 375,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.3056
    }
   ]
  },
  {
   "name": "Round pin into a hole",
   "first": 264,
   "best": 189,
   "cuts": [
    {
     "kind": "software",
     "share": 0.2841
    }
   ]
  },
  {
   "name": "Steel plate from a rimmed tray into a slot",
   "first": 586,
   "best": 422,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.2799
    }
   ]
  },
  {
   "name": "Box into a carton with springy flaps",
   "first": 484,
   "best": 362,
   "cuts": [
    {
     "kind": "software",
     "share": 0.2521
    }
   ]
  },
  {
   "name": "Ball from a corner into a cup",
   "first": 175,
   "best": 132,
   "cuts": [
    {
     "kind": "software",
     "share": 0.2457
    }
   ]
  },
  {
   "name": "Part hooked out of a bent cable duct",
   "first": 520,
   "best": 404,
   "cuts": [
    {
     "kind": "software",
     "share": 0.2231
    }
   ]
  },
  {
   "name": "Eight washers gathered",
   "first": 674,
   "best": 525,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.2211
    }
   ]
  },
  {
   "name": "Valve handwheel, four turns",
   "first": 239,
   "best": 188,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.2134
    }
   ]
  },
  {
   "name": "Cylinder rolled under a machine base",
   "first": 192,
   "best": 160,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.1094
    },
    {
     "kind": "software",
     "share": 0.0573
    }
   ]
  },
  {
   "name": "Pin into a hole at the bottom of a recess",
   "first": 205,
   "best": 172,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.161
    }
   ]
  },
  {
   "name": "Keypad sequence within a force window",
   "first": 166,
   "best": 142,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.1446
    }
   ]
  },
  {
   "name": "Wide box onto a shelf",
   "first": 212,
   "best": 183,
   "cuts": [
    {
     "kind": "software",
     "share": 0.1368
    }
   ]
  },
  {
   "name": "Cabinet door with a side release",
   "first": 317,
   "best": 282,
   "cuts": [
    {
     "kind": "hardware",
     "share": 0.1104
    }
   ]
  },
  {
   "name": "Screw dropped into a gap in a machine",
   "first": 211,
   "best": 190,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0995
    }
   ]
  },
  {
   "name": "Book from a packed shelf",
   "first": 162,
   "best": 147,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0926
    }
   ]
  },
  {
   "name": "Vial into a self-closing drawer",
   "first": 702,
   "best": 644,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0826
    }
   ]
  },
  {
   "name": "Square pin into a square hole",
   "first": 176,
   "best": 163,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0739
    }
   ]
  },
  {
   "name": "Long rod drawn out by one end",
   "first": 174,
   "best": 162,
   "cuts": [
    {
     "kind": "software",
     "share": 0.069
    }
   ]
  },
  {
   "name": "Pin into an inclined hole",
   "first": 224,
   "best": 221,
   "cuts": [
    {
     "kind": "software",
     "share": 0.0134
    }
   ]
  },
  {
   "name": "Ring from a narrow-necked container",
   "first": 236,
   "best": 236,
   "cuts": []
  }
 ],
 "photos": {
  "real/fingers-printed": "assets/img/real/fingers-printed.webp",
  "real/fingers-opening": "assets/img/real/fingers-opening.webp",
  "real/fingers-bracket": "assets/img/real/fingers-bracket.webp",
  "real/box-corner": "assets/img/real/box-corner.webp",
  "real/box-sleeves": "assets/img/real/box-sleeves.webp",
  "wrist-1": "assets/img/stories/wrist-1.webp",
  "wrist-2": "assets/img/stories/wrist-2.webp"
 },
 "loop": [
  {
   "limit": "Too short to reach in",
   "fix": "Rod and suction cup",
   "final": false,
   "operate": {
    "design": 0,
    "frame": "assets/img/loop/see-1.webp",
    "camera": "Wrist camera, with the points it measured",
    "report": [
     {
      "tool": "measure_depth",
      "text": "rim at z = 0.258 m"
     },
     {
      "tool": "measure_depth",
      "text": "bracket at z = 0.012 m"
     }
    ],
    "note": "Top of the bin at z 0.258, opening about 70 mm. Bracket face at z 0.012. The original short fingers cannot reach in. Did not force it.",
    "note_zh": "筒顶z=.258，口约70mm……支架平面测点(-.165,.6334,.012)……原装短手指无法深入；未强行触碰。"
   },
   "check": {
    "design": 1,
    "preview": "assets/img/loop/check-1.webp",
    "tries": [
     {
      "ok": true,
      "text": "Passed: 0.24 kg of the 2.75 kg allowed, every part seated, no overlaps.",
      "rows": [
       [
        true,
        "1 part built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        true,
        "No parts overlap"
       ],
       [
        true,
        "Mass 0.24 of 2.75 kg"
       ]
      ]
     }
    ]
   },
   "redesign": {
    "design": 1,
    "files": [
     [
      "assembly.json",
      "new"
     ],
     [
      "stem.py",
      "new"
     ]
    ],
    "code": [
     {
      "file": "stem.py",
      "lines": [
       [
        "",
        "import cadquery as cq"
       ],
       [
        "",
        "base = cq.Workplane('XY').circle(.025).extrude(.012)"
       ],
       [
        "hl",
        "stem = cq.Workplane('XY').circle(.007).extrude(.290)"
       ],
       [
        "",
        "result = base.union(stem)"
       ]
      ]
     },
     {
      "file": "assembly.json",
      "lines": [
       [
        "hl",
        "\"end_effector\": \"suction_20\","
       ]
      ]
     }
    ]
   },
   "mount": {
    "design": 1,
    "image": "assets/img/stories/bin-1.webp",
    "note": "A 290 mm rod carries a 20 mm suction cup in place of the short-finger gripper, to pass the 70 mm opening and reach the bracket at the bottom. The wrist camera stays above the flange.",
    "note_zh": "以290毫米细杆承载20毫米吸盘，替换短指夹爪，以便穿过70毫米筒口触及筒底支架；腕部相机留在法兰上方。"
   }
  },
  {
   "limit": "Rim hides the bracket",
   "fix": "Camera moved",
   "final": false,
   "operate": {
    "design": 1,
    "frame": "assets/img/loop/see-2.webp",
    "camera": "Wrist camera",
    "report": [
     {
      "tool": "move",
      "text": "Stopped: the robot pressed on something with about 190 N in total, through end effector (about 215 N)."
     }
    ],
    "note": "Near the bracket, at z 0.02, the cup touches something; sealed = false. The camera is on the north side and the rim blocks it. Next: put it on the south side to see the contact.",
    "note_zh": "吸盘接近支架z=.02时碰到东西，sealed=false。相机在北侧，被筒口遮挡，改v2相机南侧以看清接触区。"
   },
   "check": {
    "design": 2,
    "preview": "assets/img/loop/check-2.webp",
    "tries": [
     {
      "ok": true,
      "text": "Passed: 0.24 kg of the 2.75 kg allowed, every part seated, no overlaps.",
      "rows": [
       [
        true,
        "1 part built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        true,
        "No parts overlap"
       ],
       [
        true,
        "Mass 0.24 of 2.75 kg"
       ]
      ]
     }
    ]
   },
   "redesign": {
    "design": 2,
    "files": [
     [
      "assembly.json",
      "changed"
     ],
     [
      "stem.py",
      "same"
     ]
    ],
    "code": [
     {
      "file": "assembly.json",
      "lines": [
       [
        "",
        "\"wrist_camera\": {"
       ],
       [
        "",
        "  \"on\": \"flange\","
       ],
       [
        "-",
        "  \"pos\": [0.05, 0, 0.0238],"
       ],
       [
        "+",
        "  \"pos\": [-0.05, 0, 0.0238],"
       ]
      ]
     }
    ]
   },
   "mount": {
    "design": 2,
    "image": "assets/img/stories/bin-2.webp",
    "note": "Move the wrist camera to the other side of the rod, so it can see past the rim to the bracket in the corner. Keep the rod and the 20 mm cup, which already reach into the bin.",
    "note_zh": "将腕部相机移到细杆另一侧，使相机能越过筒口看见偏角支架；保留已能进入筒内的细杆和20毫米吸盘。"
   }
  },
  {
   "limit": "Cup lands at an angle",
   "fix": "Offset joint",
   "final": false,
   "operate": {
    "design": 2,
    "frame": "assets/img/loop/see-3.webp",
    "camera": "Wrist camera, after the move",
    "report": [
     {
      "tool": "move",
      "text": "Stopped short: blocked by contact at end effector (about 15 N)."
     }
    ],
    "note": "From the south side the camera sees the bracket face. With the cup tilted 7.5° or 4.8°, contact stops it at z 0.021 and 0.0197; sealed = false both times. Next: offset the end so the cup stays level and the rod centred.",
    "note_zh": "相机南侧可见支架平面……吸盘倾角7.5或4.8度接触时TCP停在z .021/.0197，sealed均false。v3改末端偏置(手x+.025,y-.025)，保持吸盘水平，杆居中。"
   },
   "check": {
    "design": 3,
    "preview": "assets/img/loop/check-3.webp",
    "tries": [
     {
      "ok": false,
      "text": "Rejected: the CAD build failed.",
      "rows": [
       [
        false,
        "CAD build failed"
       ],
       [
        null,
        "Parts on their mounts"
       ],
       [
        null,
        "No parts overlap"
       ],
       [
        null,
        "Mass"
       ]
      ]
     },
     {
      "ok": true,
      "text": "Passed: 0.25 kg of the 2.75 kg allowed, every part seated, no overlaps.",
      "rows": [
       [
        true,
        "2 parts built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        true,
        "No parts overlap"
       ],
       [
        true,
        "Mass 0.25 of 2.75 kg"
       ]
      ]
     }
    ]
   },
   "redesign": {
    "design": 3,
    "files": [
     [
      "assembly.json",
      "changed"
     ],
     [
      "stem.py",
      "same"
     ],
     [
      "bridge.py",
      "new"
     ]
    ],
    "code": [
     {
      "file": "bridge.py",
      "lines": [
       [
        "hl",
        "result = cq.Workplane('XY').box(.0494,.014,.008,centered=(True,True,False)).rotate((0,0,0),(0,0,1),-45).translate((.0125,-.0125,0))"
       ]
      ]
     },
     {
      "file": "assembly.json",
      "lines": [
       [
        "+",
        "{\"name\": \"bridge\", \"cad\": \"bridge.py\", \"material\": \"printed_plastic\","
       ],
       [
        "+",
        " \"on\": \"stem\", \"pos\": [0, 0, 0.29],"
       ],
       [
        "+",
        " \"end_effector_mount\": {\"pos\": [0.025, -0.025, 0.008]}}"
       ]
      ]
     }
    ]
   },
   "mount": {
    "design": 3,
    "image": "assets/img/stories/bin-3.webp",
    "note": "Add a 25 mm offset joint in two directions, so the cup lies flat on the corner bracket while the rod passes through the middle of the opening. This fixes the tilted contact that would not seal.",
    "note_zh": "增加25毫米双向偏置接头，使细杆居中穿过筒口时吸盘可水平贴合角落支架，解决倾斜接触不能密封的问题。"
   }
  },
  {
   "limit": "Still no seal",
   "fix": "Long fingers",
   "final": false,
   "operate": {
    "design": 3,
    "frame": "assets/img/loop/see-4.webp",
    "camera": "Wrist camera",
    "report": [
     {
      "tool": "move",
      "text": "Stopped short: blocked by contact at end effector (about 20 N)."
     }
    ],
    "note": "Level, the cup still stops at z 0.0179; sealed = false, with 15 to 20 N of contact. Switch to gripping: 300 mm fingers, the end offset, about 42 mm opening at most, 4 mm rubber tips.",
    "note_zh": "水平吸盘接触也停在TCPz=.0179，sealed=false；接触力15-20N，支架顶面z=.012。转为v4机械夹持：300mm长指、末端手x+.025/y-.025偏置、开口最大约42mm，橡胶4mm厚指尖。"
   },
   "check": {
    "design": 4,
    "preview": "assets/img/loop/check-4.webp",
    "tries": [
     {
      "ok": false,
      "text": "Rejected: the two elbow pieces overlap by 8 mm.",
      "rows": [
       [
        true,
        "8 parts built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        false,
        "The elbows overlap by 8 mm"
       ],
       [
        true,
        "Mass 0.43 of 2.75 kg"
       ]
      ]
     },
     {
      "ok": false,
      "text": "Rejected: the wrist camera overlaps the gripper by 2.6 mm.",
      "rows": [
       [
        true,
        "8 parts built as STL"
       ],
       [
        false,
        "Camera 2.6 mm into its mount"
       ],
       [
        false,
        "Camera overlaps gripper by 2.6 mm"
       ],
       [
        true,
        "Mass 0.42 of 2.75 kg"
       ]
      ]
     },
     {
      "ok": true,
      "text": "Passed: 0.42 kg of the 2.75 kg allowed, every part seated, no overlaps.",
      "rows": [
       [
        true,
        "8 parts built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        true,
        "No parts overlap"
       ],
       [
        true,
        "Mass 0.42 of 2.75 kg"
       ]
      ]
     }
    ]
   },
   "redesign": {
    "design": 4,
    "files": [
     [
      "assembly.json",
      "changed"
     ],
     [
      "base_pos.py",
      "new"
     ],
     [
      "base_neg.py",
      "new"
     ],
     [
      "shaft.py",
      "new"
     ],
     [
      "elbow.py",
      "new"
     ],
     [
      "tip.py",
      "new"
     ]
    ],
    "code": [
     {
      "file": "assembly.json",
      "lines": [
       [
        "-",
        "\"end_effector\": \"suction_20\","
       ],
       [
        "+",
        "\"end_effector\": \"franka_hand\","
       ],
       [
        "+",
        "\"original_fingers\": \"remove\","
       ],
       [
        "+",
        "{\"name\": \"tip_pos\", \"cad\": \"tip.py\", \"material\": \"rubber\","
       ],
       [
        "+",
        " \"on\": \"elbow_pos\", \"pos\": [0.025, 0, 0.008]}"
       ]
      ]
     },
     {
      "file": "shaft.py",
      "lines": [
       [
        "hl",
        "result=cq.Workplane('XY').box(.012,.004,.258,centered=(True,False,False))"
       ]
      ]
     }
    ]
   },
   "mount": {
    "design": 4,
    "image": "assets/img/stories/bin-4.webp",
    "note": "Switch to slender 300 mm gripper fingers with the ends offset 25 mm forward, 4 mm rubber tips and at most 42 mm of opening. A small tilt keeps the shafts off the rim so they grip the bracket's edge directly.",
    "note_zh": "改为300毫米细长机械夹指，末端前偏25毫米并采用4毫米橡胶指尖，最大有效开口42毫米；通过小倾角让杆避开筒口，直接夹住支架边缘。"
   }
  },
  {
   "limit": "Tips start in the table",
   "fix": "Tilted 30°",
   "final": false,
   "operate": {
    "design": 4,
    "frame": "assets/img/loop/see-5.webp",
    "camera": "Overview camera, at the start pose",
    "report": [
     {
      "tool": "load_design",
      "text": "\"tip_pos_m\": [-0.0, 0.5162, -0.0526]"
     }
    ],
    "note": "The tip starts at z −0.0526, below the table top. The first move hits hard and never gets in. Next: mount the fingers 30° forward, which puts the starting tip at about z 0.016.",
    "note_zh": "初始TCP z=-.0526，第一次运动强接触，未完成进入。v5夹指安装前倾30度，初始TCP估计z=.016。"
   },
   "check": {
    "design": 5,
    "preview": "assets/img/loop/check-5.webp",
    "tries": [
     {
      "ok": false,
      "text": "Rejected: each finger shaft overlaps its base by 3 mm.",
      "rows": [
       [
        true,
        "8 parts built as STL"
       ],
       [
        false,
        "Both shafts 3 mm into their mounts"
       ],
       [
        false,
        "Shafts overlap their bases by 3 mm"
       ],
       [
        true,
        "Mass 0.42 of 2.75 kg"
       ]
      ]
     },
     {
      "ok": true,
      "text": "Passed: 0.42 kg of the 2.75 kg allowed, every part seated, no overlaps.",
      "rows": [
       [
        true,
        "8 parts built as STL"
       ],
       [
        true,
        "Parts on their mounts"
       ],
       [
        true,
        "No parts overlap"
       ],
       [
        true,
        "Mass 0.42 of 2.75 kg"
       ]
      ]
     }
    ]
   },
   "redesign": {
    "design": 5,
    "files": [
     [
      "assembly.json",
      "changed"
     ],
     [
      "base_pos.py",
      "same"
     ],
     [
      "base_neg.py",
      "same"
     ],
     [
      "shaft.py",
      "same"
     ],
     [
      "elbow.py",
      "same"
     ],
     [
      "tip.py",
      "same"
     ]
    ],
    "code": [
     {
      "file": "assembly.json",
      "lines": [
       [
        "",
        "{\"name\": \"shaft_pos\", \"cad\": \"shaft.py\", \"on\": \"base_pos\","
       ],
       [
        "-",
        " \"pos\": [0, -0.019, 0.012]},"
       ],
       [
        "+",
        " \"pos\": [0, -0.014, 0.014],"
       ],
       [
        "+",
        " \"z_axis\": [0.5, 0, 0.8660254037844386],"
       ],
       [
        "+",
        " \"x_axis\": [0.8660254037844386, 0, -0.5]},"
       ]
      ]
     }
    ]
   },
   "mount": {
    "design": 5,
    "image": "assets/img/stories/bin-5.webp",
    "note": "Tilt the long fingers 30° forward of the palm so the tips do not go into the table at reset, and widen the starting gap between them. Turn them near vertical to work.",
    "note_zh": "将长指相对手掌前倾30度，避免复位时指尖穿入桌面，并放宽初始指间间隙；工作时再将长指转为近竖直。"
   }
  },
  {
   "limit": "Bracket on the tray",
   "fix": "372 steps",
   "final": true,
   "operate": {
    "design": 5,
    "frame": "assets/img/loop/see-6.webp",
    "camera": "Overview camera",
    "report": [
     {
      "tool": "move",
      "text": "The attempt has ended. \"status\": \"succeeded\", \"step\": 372"
     }
    ],
    "note": "First success, in 372 steps. Grip the bracket's raised edge, lift it straight up past the rim, move over the tray, lower it and open.",
    "note_zh": "首次成功 r6 / v5：372步，status=succeeded。夹取支架凸边……抽出……跨到(.15,.555,.32)，下放(.15,.555,.04)同时朝下，open10步、抬升1步即成功。"
   }
  }
 ],
 "hero": {
  "seconds": 38.07,
  "poster": 9.2,
  "cues": [
   {
    "op": [
     0.0,
     1.57,
     2.23
    ],
    "rd": [
     2.23,
     3.37
    ],
    "tries": [
     3.37
    ],
    "ck": [
     3.37,
     4.13
    ],
    "mt": [
     4.13,
     5.27
    ]
   },
   {
    "op": [
     5.27,
     7.27,
     7.93
    ],
    "rd": [
     7.93,
     9.07
    ],
    "tries": [
     9.07
    ],
    "ck": [
     9.07,
     9.83
    ],
    "mt": [
     9.83,
     10.97
    ]
   },
   {
    "op": [
     10.97,
     13.13,
     13.8
    ],
    "rd": [
     13.8,
     14.93
    ],
    "tries": [
     14.93,
     16.13
    ],
    "ck": [
     14.93,
     16.9
    ],
    "mt": [
     16.9,
     18.03
    ]
   },
   {
    "op": [
     18.03,
     20.13,
     20.8
    ],
    "rd": [
     20.8,
     21.93
    ],
    "tries": [
     21.93,
     23.13,
     24.33
    ],
    "ck": [
     21.93,
     25.1
    ],
    "mt": [
     25.1,
     26.23
    ]
   },
   {
    "op": [
     26.23,
     27.03,
     28.03
    ],
    "rd": [
     28.03,
     29.17
    ],
    "tries": [
     29.17,
     30.37
    ],
    "ck": [
     29.17,
     31.13
    ],
    "mt": [
     31.13,
     32.27
    ]
   },
   {
    "op": [
     32.27,
     36.47,
     38.07
    ]
   }
  ],
  "turns": [
   {
    "caption": "The original gripper cannot reach the bracket at the bottom of the bin. The agent designs a long rod with a suction cup.",
    "code": [
     [
      "file",
      "stem.py",
      "new"
     ],
     [
      "hl",
      "  .circle(.007)"
     ],
     [
      "hl",
      "  .extrude(.290)"
     ],
     [
      "file",
      "assembly.json",
      "new"
     ],
     [
      "hl",
      "\"end_effector\": \"suction_20\""
     ]
    ]
   },
   {
    "caption": "The rod reaches in, but the rim hides the bracket from the wrist camera. The agent moves the camera.",
    "code": [
     [
      "file",
      "assembly.json",
      "edited"
     ],
     [
      "",
      "\"wrist_camera\": {"
     ],
     [
      "-",
      "  \"pos\": [0.05, 0, 0.0238],"
     ],
     [
      "+",
      "  \"pos\": [-0.05, 0, 0.0238],"
     ]
    ]
   },
   {
    "caption": "Now the camera shows the cup landing on the bracket at an angle. The agent adds an offset joint.",
    "code": [
     [
      "file",
      "bridge.py",
      "new"
     ],
     [
      "hl",
      "  .box(.0494,.014,.008,…)"
     ],
     [
      "hl",
      "  .rotate((0,0,0),(0,0,1),-45)"
     ],
     [
      "hl",
      "  .translate((.0125,-.0125,0))"
     ]
    ]
   },
   {
    "caption": "The cup still cannot seal, so the agent switches to long fingers. The builder sends them back twice before they pass.",
    "code": [
     [
      "file",
      "shaft.py",
      "new"
     ],
     [
      "hl",
      "  .box(.012,.004,.258,…)"
     ],
     [
      "file",
      "assembly.json",
      "edited"
     ],
     [
      "-",
      "\"end_effector\": \"suction_20\","
     ],
     [
      "+",
      "\"end_effector\": \"franka_hand\","
     ]
    ]
   },
   {
    "caption": "At the start pose the long fingertips are inside the table. The agent tilts the fingers 30° forward.",
    "code": [
     [
      "file",
      "assembly.json",
      "edited"
     ],
     [
      "",
      "\"name\": \"shaft_pos\","
     ],
     [
      "+",
      "\"z_axis\": [0.5, 0, 0.866…],"
     ],
     [
      "+",
      "\"x_axis\": [0.866…, 0, -0.5]"
     ]
    ]
   },
   {
    "caption": "The fifth design takes the bracket out of the bin and puts it on the tray."
   }
  ]
 }
};
