import TypeEffect from "./Typing";

export default function Home() {
    return (
      <main className="space-y-8">

      {/* hero section */}
      <section className="realtive h-screen w-screen" id='hero'>

        {/* background image */}
        <div className="absolute bg-[url('images/Landing.webp')] w-screen h-screen bg-cover bg-no-repeat bg-position-[80%_center] brightness-45 z-[-1]"></div>

        <div className="absolute w-full text-4xl md:text-6xl z-2 pl-[5vw] top-1/2 -translate-y-1/2 leading-[1.2]">
          <h1>你好</h1>
          <h1 className="whiespace-pre">我是<TypeEffect strings={[' Justmore5mins',"程式貓成員","機器人校隊隊長"]}/></h1>
          <button>
            <span className="absolute inset-0 bg-[#3b82ca] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-9"></span>
            {/* <span className="relative z-10 text-2xl">
            往下看更多
            </span> */}
          </button>
        </div>
      </section>
      {/* About me */}
      <section className="relative md:flex w-[80%] md:w-[70%] mx-auto md:items-center text-lg break-all gap-8 " id='AboutMe'>
        <img src="/images/Introducing.webp" alt="" className="md:w-[40%] mt-4 border-2 border-[#5a626b] rounded-4xl"/>
        <div className="block mt-5 md:mt-0 space-y-3">
          <h1 className="text-4xl">關於我</h1>
          <hr className="w-27 h-1 mt-1 bg-[#5a626b] border-[#5a626b] mb-5"/>
          <p>我是 Justmore5mins，一個喜歡動手做的開發者</p>
          <p>在國中參加科展時，發現想法可以藉由程式轉為現實，我開始喜歡將想法一步步變為能與現實互動的東西。到了高中，參加了機器人校隊，投入到機器人程式開發、電腦視覺與自動化，我也在一次次實作中找到自己的方向。</p>
          <p>在生成式 AI 近乎氾濫的現代，取得快速的結果變得比過去容易許多，但我始終覺得，真正有價值的不只是知道答案，而是理解它為什麼能運作，以及當它出錯時，自己能不能找到原因。</p>
          <p>因此，比起快速接觸大量不同的技術，我更喜歡挑一個真正感興趣的領域深入研究。從電腦視覺到機器人自動化，我常常在完成一個專案後，又開始思考下一個問題：能不能做得更好？能不能讓它解決更多事情？</p>
          <p>對我而言，寫程式不只是將想法實現的工具，也是探索問題的一種方式。我希望持續透過實作累積經驗，理解技術背後的原理，也把每一次遇到的問題，變成下一次做得更好的理由。</p>
        </div>
      </section>
      {/* Tech stack */}
      <section id='TechStack' className="w-[90%] mx-auto md:w-[70%]">
        <div >
          <h1 className="text-4xl">技能樹</h1>
          <hr className="w-27 h-1 mt-1 bg-[#5a626b] border-[#5a626b]"/>
          <table className="mt-5 w-full border-separate border-spacing-y-3">
            <tbody className="
              [&_tr]:h-12
              [&_td:first-child]:w-32
              [&_td]:align-middle
              [&_h1]:text-2xl
              [&_h1]:font-medium
              [&_progress]:ml-auto
            ">
              <tr>
                <td><h1>程式能力</h1></td>
                <td>
                  <div className="relative h-1 w-full bg-gray-300">
                    <div className="ml-auto h-full w-[20%] bg-[#5a626b]" />

                    <span className="absolute bottom-2 right-[20%] text-lg text-[#5a626b]">
                      Python / 視覺辨識 / 機器人程式
                    </span>
                  </div>
                </td>
              </tr>

              <tr>
                <td><h1>創客能力</h1></td>
                <td>
                  <div className="relative h-1 w-full bg-gray-300">
                    <div className="ml-auto h-full w-[30%] bg-[#5a626b]" />

                    <span className="absolute bottom-2 right-[30%] text-lg text-[#5a626b]">
                      Arduino 專案 / 工業機器人設計 / 基礎加工
                    </span>
                  </div>
                </td>
              </tr>

              <tr>
                <td><h1>影音剪輯</h1></td>
                <td>
                  <div className="relative h-1 w-full bg-gray-300">
                    <div className="ml-auto h-full w-[40%] bg-[#5a626b]" />

                    <span className="absolute bottom-2 right-[40%] text-lg text-[#5a626b]">
                      Premiere Pro / Adobe Audition 影音剪輯
                    </span>
                  </div>
                </td>
              </tr>

              <tr>
                <td><h1>團隊協作</h1></td>
                <td>
                  <div className="relative h-1 w-full bg-gray-300">
                    <div className="ml-auto h-full w-[30%] bg-[#5a626b]" />

                    <span className="absolute bottom-2 right-[30%] text-lg text-[#5a626b]">
                      FRC 機器人校隊 / 程式貓科技教育成員
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      {/* 專案庫 */}
      <section className="w-[90%] md:w-[70%] mx-auto" id='Projects'>
        <h1 className="text-4xl">專案遊樂場</h1>
        <hr className="w-45 h-1 mt-1 bg-[#5a626b] border-[#5a626b]"/>
        <div className="
            mt-5

            [&>div]:flex
            [&>div]:w-full
            [&>div]:flex-col
            [&>div]:overflow-hidden
            [&>div]:rounded-4xl
            [&>div]:border
            [&>div]:border-[#5a626b]
            [&>div]:bg-transparent
            [&>div]:text-gray-100
            [&>div]:md:flex-row
            [&>div]:mt-5
            
          ">
            {/* 希羅噴泉 */}
            <div>
              <div className="aspect-video w-[40%] shrink-0  md:aspect-auto md:w-2/5 justify-center">
                <img
                  src="images/xereo.webp"
                  alt="Project preview"
                  className="w-3/5 object-contain bg-transparent mx-auto"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  希羅噴泉
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  國中時，受到自然老師的邀請，製作了「希羅噴泉-水撲滿屋頂灑水系統之應用」的科展，利用水的重力位能差帶動水從低處往高處流。透過這種方式，我們可以在不用額外動力的前提下將低處的水幫浦到高處。在實驗室中，我們在測試自製的寶特瓶與壓克力罐成功後，使用了桶裝水的塑膠桶作為儲水裝置，並且將高度差放大到最高瓶與最低瓶相差 4 層樓。噴泉的功能雖然能正常運作，不過運作時產生的氣壓差與密封條件都要嚴峻的多。如果要實際應用在建築中，會需要水塔等大量水的支持與金屬焊接的密封性才有可能達成。
                </p>

                <a
                  href="https://files.justmore5mins.com/portfolio/xereo"
                  id='btn'
                  className="
                    mt-6 w-fit
                    border border-[#5a626b]
                    px-5 py-2.5
                    font-medium text-gray-100
                    transition
                    hover:bg-[#5a626b]
                    hover:text-white
                  "
                >
                  報告 PDF
                </a>
              </div>
            </div>

            {/* 智慧環境監控系統 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/environ.webp"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  智慧環境監控系統
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  國三準備會考之餘。同樣被自然老師邀請，製作「智慧環境監控系統」的科展。透過整合各類感測器、 NodeMCU 、 Arduino 製作而成，實時監測環境的狀態。當數值如溫濕度、一氧化碳濃度、瓦斯濃度等任一數值出現異常，除了會大聲放出提示音外。也會用 LINE 傳送通知給使用者。這也是我第一次利用程式與簡單電路讓科技走進生活。
                </p>

                <a
                  href="https://files.justmore5mins.com/portfolio/smarthome"
                  id='btn'
                  className="
                    mt-6 w-fit
                    border border-[#5a626b]
                    px-5 py-2.5
                    font-medium text-gray-100
                    transition
                    hover:bg-[#5a626b]
                    hover:text-white
                  "
                >
                  報告 PDF
                </a>
              </div>
            </div>


            {/* ROS 2 與視覺辨識入門 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/vision.jpeg"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  ROS 2 與 Jetson Orin Nano
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  高一時，我加入學校的機器人校隊。在一次的週末中，我藉由校隊的資源參與視覺辨識的研習。研習中，Jetson Orin Nano 作為視覺協同處理器，使用 ROS 2 節點與文件的資料流模式，讓一個相機的畫面可以被多個子程式同時運用。利用這個特性，讓一支網路攝影機同時做機器定位和物件辨識從不可能成為可能。
                </p>
              </div>
            </div>


            {/* YOLO 物件辨識與 AprilTag 視覺定位 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/yolo.webp"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  YOLO 物件辨識與 AprilTag 視覺定位
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  在 2025 年的題目中，有視覺輔助或完全自動的吸取系統都能很大程度地幫助操控者在比賽時增加操控效率與精準度。這時，視覺辨識與定位就顯得格外重要。視覺辨識可以讓機器人擁有雙眼，知道比賽道具與自己的相對位置，可以更有效率與無操縱者視覺死角的控制。
                </p>
                <p className="mt-4 leading-7 text-gray-400">
                  而在自動控制中，機器人在沒有視覺定位輔助時，只能依靠馬達編碼器讀數與陀螺儀朝向來判斷自己在場地中的位置。當機器人的輪子打滑、被別的機器人按在牆上或是輪子直接騰空都有可能導致馬達編碼器失準，進而導致自動控制失效。為了解決這種狀況，比賽官方每年都會在場地的固定位置擺放外觀像 QRCode 的 AprilTag 定位標記。透過已知大小與位置。機器人可以利用相機取得的資料進行二次處理，最終獲得一個誤差約在 20 公分以內的定位結果。再利用卡爾曼濾波器將雜訊濾除與結合馬達編碼器的資料，我們就獲得了一個持續且可信任的實時位置資料。
                </p>
              </div>
            </div>

            {/* PID 控制與機構自動化 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <video
                  src="videos/intake.mp4" 
                  muted
                  playsInline
                  autoPlay
                  loop
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  PID 控制與機構自動化
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  機構控制中，程式要做的除了讓機構動起來之外，還要思考如何讓機構「流暢地」動起來。除了最基本與暴力的閉環控制外，限制移動的最大速度與最大加速度不只可以讓機構動的更平滑，間接保護機構外，也可以降低瞬間抽的最大電流，讓系統在高負載時可以不那麼容易碰到重啟電壓。

                </p>
              </div>
            </div>
            {/* FRC 2025 季後賽 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/offseason.png"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  FRC 2025 季後賽
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  這次的季後賽是驗收我們這一屆成果的舞台，由於招生關係，參與季後賽的人只有七個，多數成員都在機構組或是加工製造，而程式只有我一個人負責。我身為隊長，除了要監督機構設計與製造進度外，也需要負責協調與做機構的決策。在今年季後賽時，由於時間過於緊湊，所以只有在機器上裝網路攝影機與使用未來會用來做視覺定位的軟體用來串流影像。將相機裝在得分機構上是因為在實際比賽中，得分目標常會因為距離或其他機器人阻擋看不清楚。這時，有網路攝影機的幫忙就可以實時獲得最清楚的得分畫面，大幅降低失誤的可能性。
                </p>
                <p className="mt-4 leading-7 text-gray-400">
                  在比賽時，我們成功且有效率地得分，加上隊友的協助，我們在資格賽中得到了 <a href='https://www.thebluealliance.com/team/8569/2025'>5-1-0</a> 的成績，位居 <a href='https://www.thebluealliance.com/event/2025tacy#rankings'>資格賽排名第三</a>。
                  
                  在後來的雙敗淘汰賽中，我們與 <a href="https://sites.google.com/view/frc8805/首頁">南光高中 - 8805</a> 和 <a href="https://www.instagram.com/frc_10034/">宜蘭聯隊 - 10034</a> 組成第三聯盟。取得了聯盟第五的成績。
                </p>
                <a
                  href="https://www.youtube.com/watch?v=gW3P4V00gQs"
                  id='btn'
                  className="
                    mt-6 w-fit
                    border border-[#5a626b]
                    px-5 py-2.5
                    font-medium text-gray-100
                    transition
                    hover:bg-[#5a626b]
                    hover:text-white
                  "
                >
                  比賽影片
                </a>
              </div>
            </div>
            {/* 自動循跡與點位式自動路徑規劃 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/PathPlanner.png"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  自動循跡與點位式自動路徑規劃
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  在 2025 季後賽時，我們使用的是預先規劃的路徑，並在自動時間時執行。透過這種方法，我們可以用最簡單的方式在完整測試後獲得一個可動的系統。但在 2026 年的題目中，場地的狀態會因為機器人的狀態而有不同，這時固定的路徑反而成為限制，讓自動時間沒辦法最大化得分分數。這時，結合了視覺定位與物件辨識的自動控制系統就發揮了奇效。物件辨識系統能自動追蹤比賽物件，讓機器自己取得後回到得分區得分。這個系統也能套用在手動控制時間，除了自動化可以減小操控者失誤的可能性外，也可以縮短每次得分所需要的時間。
                </p>

                <p className="mt-4 leading-7 text-gray-400">
                  此外，再結合機構間的自動控制指令（例如在得分機構可以得分時傳送機構自動把比賽道具送到得分機構中），就可以得到一個（理論上）可靠且可重複的自動得分系統。
                </p>
              </div>
            </div>
            {/* 夏威夷區域賽 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/Hawaii.png"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  夏威夷區域賽
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  因為篇幅關係，還在想要怎麼呈現，敬請期待。
                </p>
              </div>
            </div>
            {/* 程式貓專案管理網 */}
            <div>
              <div className="aspect-video w-full shrink-0 bg-[#1a1d21] md:aspect-auto md:w-2/5">
                <img
                  src="images/Codecat.png"
                  alt="Project preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
                <h2 className="text-3xl font-semibold tracking-tight">
                  程式貓專案管理網
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  有鑒於程式貓的團隊成員常常受到垃圾回報干擾，於是我提議建立一個專案管理網，除了可以統合目前有在運營的專案外，也可以建立問題回報系統，讓問題回報與處理更有規則。此外，在問題回報方面，透過 Turnstile 的 CAPTCHA 驗證，有效地過濾了垃圾回報👍。
                </p>

                <a
                  href="https://admin.codecat.tw"
                  id='btn'
                  className="
                    mt-6 w-fit
                    border border-[#5a626b]
                    px-5 py-2.5
                    font-medium text-gray-100
                    transition
                    hover:bg-[#5a626b]
                    hover:text-white
                  "
                >
                  去看看
                </a>
              </div>
            </div>
            
          </div>
      </section>
      <hr className="w-[90%] md:w-[60%] mx-auto border-[#5a626b]/40"/>
      <section className="w-[90%] md:w-[70%] mx-auto" id="FindMe">
            
          <div className="
              flex w-full flex-col
              border border-[#5a626b]/40
              bg-transparent
              text-gray-100
              p-6
              md:p-8
              mt-5
              rounded-4xl
            ">
              <h2 className="text-3xl font-semibold">
                找到我
              </h2>

              <p className="mt-2 text-gray-400">
                我在這邊喔喔喔
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href="mailto:me@justmore5mins.com"
                  className="flex items-center gap-4 text-gray-300 hover:text-white"
                >
                  <span className="w-20 text-gray-500">電子郵件</span>
                  <span>me@justmore5mins.com</span>
                </a>

                <a
                  href="https://github.com/Justmore5mins"
                  className="flex items-center gap-4 text-gray-300 hover:text-white"
                >
                  <span className="w-20 text-gray-500">GitHub</span>
                  <span>@Justmore5mins</span>
                </a>
                <a
                  href="https://www.instagram.com/justmore5mins/"
                  className="flex items-center gap-4 text-gray-300 hover:text-white"
                >
                  <span className="w-20 text-gray-500">Instagram</span>
                  <span>@justmore5mins</span>
                </a>
              </div>
            </div>
      </section>
      </main>
  );
}
