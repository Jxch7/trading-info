/* Stock Desk translations.
 * Languages: 'zh-HK' Cantonese (written Hong Kong style, Traditional characters),
 *            'zh-TW' Mandarin (Taiwan style, Traditional characters),
 *            'vi'    Vietnamese (Southern / Saigon style).
 * E: exact phrases  [English, Cantonese, Mandarin, Vietnamese]
 * P: patterns       [RegExp, Cantonese, Mandarin, Vietnamese]  $1 = group as-is, {1} = group translated
 * Brand, company and site names are left in English.
 */
(function () {
  const E = [
    // ---- navigation & shell
    ['Home', '主頁', '首頁', 'Trang chủ'], ['Predictions', '預測', '預測', 'Dự đoán'], ['Plan a trade', '計劃交易', '規劃交易', 'Lên kế hoạch'],
    ['Portfolio', '投資組合', '投資組合', 'Danh mục'], ['Learn', '學習', '學習', 'Học'], ['Resources', '資源', '資源', 'Tài nguyên'], ['Settings', '設定', '設定', 'Cài đặt'],
    ['Predict', '預測', '預測', 'Dự đoán'], ['Plan', '計劃', '規劃', 'Kế hoạch'], ['Sample data', '示範數據', '範例資料', 'Dữ liệu mẫu'], ['Main', '主選單', '主選單', 'Menu chính'],
    ['Something went wrong.', '出咗啲問題。', '發生錯誤。', 'Có lỗi rồi.'],
    ['Good morning', '早晨', '早安', 'Chào buổi sáng'], ['Good afternoon', '午安', '午安', 'Chào buổi chiều'], ['Good evening', '晚上好', '晚上好', 'Chào buổi tối'],
    ["You're looking at sample data, not real prices.", '你而家睇緊嘅係示範數據，唔係真實價格。', '你目前看到的是範例資料，不是真實價格。', 'Bạn đang coi dữ liệu mẫu, chưa phải giá thật.'],
    ['Connect two free data keys to go live — it takes about 4 minutes.', '連接兩條免費數據金鑰就可以用即時數據，大約 4 分鐘搞掂。', '連接兩組免費資料金鑰即可使用即時資料，大約只要 4 分鐘。', 'Kết nối hai mã dữ liệu miễn phí để có giá trực tiếp — chừng 4 phút là xong.'],
    ['Connect now →', '即刻連接 →', '立即連接 →', 'Kết nối ngay →'],
    ['Nasdaq 100', '納斯達克 100', '那斯達克 100', 'Nasdaq 100'], ['Dow Jones', '道瓊斯', '道瓊', 'Dow Jones'], ['Small caps', '細價股', '小型股', 'Cổ phiếu vốn nhỏ'], ['S&P 500', '標普 500', '標普 500', 'S&P 500'],
    ['Your watchlist', '你嘅觀察名單', '你的觀察清單', 'Danh sách theo dõi'], ['Edit', '編輯', '編輯', 'Sửa'],
    ['Leaning up next week', '下星期可能升', '下週偏向上漲', 'Tuần tới có thể lên'], ['Earnings this week', '今個星期公佈業績', '本週公布財報', 'Tuần này báo cáo lợi nhuận'],
    ['Moving today', '今日波動', '今日漲跌', 'Biến động hôm nay'], ['Market news', '市場新聞', '市場新聞', 'Tin thị trường'], ['Waiting for prices…', '等緊價格…', '等待報價中…', 'Đang chờ giá…'],
    ['Your watchlist is empty. Search for a stock above to add it.', '你嘅觀察名單係空嘅。喺上面搜尋股票加入。', '你的觀察清單是空的，請在上方搜尋股票加入。', 'Danh sách đang trống. Tìm cổ phiếu ở trên để thêm vô.'],
    ['Market headlines appear once live data is connected.', '連接即時數據之後就會顯示市場頭條。', '連接即時資料後會顯示市場頭條。', 'Tin chính thị trường sẽ hiện khi kết nối dữ liệu trực tiếp.'],
    ['Market news unavailable.', '暫時睇唔到市場新聞。', '目前無法取得市場新聞。', 'Chưa lấy được tin thị trường.'],
    ['No headlines right now.', '暫時冇頭條。', '目前沒有頭條。', 'Hiện chưa có tin.'],
    ['Search a company or ticker', '搜尋公司或代號', '搜尋公司或代號', 'Tìm công ty hoặc mã'], ['Search stocks', '搜尋股票', '搜尋股票', 'Tìm cổ phiếu'],
    ['Look up on the TSX', '喺多倫多交易所搵', '在多倫多交易所查詢', 'Tìm trên sàn TSX'],
    ['Nothing in your watchlist leans clearly up right now. Waiting is a position too.', '你嘅觀察名單暫時冇股票明顯偏向升。等都係一種策略。', '你的觀察清單目前沒有明顯偏多的股票。等待也是一種部位。', 'Danh sách hiện chưa có mã nào nghiêng lên rõ ràng. Đứng ngoài cũng là một lựa chọn.'],
    ['Scoring your watchlist…', '幫你嘅觀察名單評分緊…', '正在為觀察清單評分…', 'Đang chấm điểm danh sách…'],

    // ---- stock page
    ['← Back', '← 返回', '← 返回', '← Quay lại'], ['Show 50 / 200-day averages', '顯示 50 / 200 日平均線', '顯示 50 / 200 日均線', 'Hiện đường trung bình 50 / 200 ngày'],
    ['☆ Watch', '☆ 觀察', '☆ 關注', '☆ Theo dõi'], ['★ Watching', '★ 觀察緊', '★ 已關注', '★ Đang theo dõi'],
    ['Price chart', '價格走勢圖', '價格走勢圖', 'Biểu đồ giá'], ['Latest news', '最新新聞', '最新新聞', 'Tin mới nhất'], ['Show more', '睇多啲', '顯示更多', 'Coi thêm'],
    ["The desk's read", '分析台睇法', '分析台觀點', 'Nhận định'], ['Looks favourable', '睇落有利', '看起來有利', 'Có vẻ thuận lợi'], ['Looks weak', '睇落偏弱', '看起來偏弱', 'Có vẻ yếu'], ['Wait for now', '暫時等等', '暫時觀望', 'Tạm thời chờ'],
    ['The trend and strength line up for buying.', '趨勢同強弱都支持買入。', '趨勢與強弱都支持買進。', 'Xu hướng và sức mạnh đều ủng hộ mua.'],
    ['Trend and strength both point down.', '趨勢同強弱都向下。', '趨勢與強弱都向下。', 'Xu hướng và sức mạnh đều đi xuống.'],
    ['The signals don’t line up. Waiting is a fine choice.', '訊號唔一致，等一等係好選擇。', '訊號不一致，觀望是不錯的選擇。', 'Tín hiệu không khớp nhau. Chờ thêm là lựa chọn ổn.'],
    ['See the reasoning', '睇分析過程', '查看分析理由', 'Coi lý do'], ['Plan this trade', '計劃呢單交易', '規劃這筆交易', 'Lên kế hoạch cho lệnh này'], ['Copy for Claude', '複製畀 Claude', '複製給 Claude', 'Chép cho Claude'],
    ['Reading the chart…', '睇緊走勢圖…', '正在讀取走勢圖…', 'Đang đọc biểu đồ…'],
    ['Trend', '趨勢', '趨勢', 'Xu hướng'], ['Relative strength vs SPY', '相對 SPY 嘅強弱', '相對 SPY 的強弱', 'Sức mạnh so với SPY'], ['Relative strength vs the TSX 60', '相對多倫多 60 指數嘅強弱', '相對多倫多 60 指數的強弱', 'Sức mạnh so với TSX 60'],
    ['Earnings', '業績', '財報', 'Lợi nhuận'], ['Gap-aware invalidation', '計埋裂口嘅止蝕位', '考慮跳空的停損點', 'Điểm cắt lỗ tính cả khoảng trống giá'], ['Decision', '決定', '結論', 'Quyết định'],
    ['52-week low', '52 週低位', '52 週低點', 'Thấp nhất 52 tuần'], ['52-week high', '52 週高位', '52 週高點', 'Cao nhất 52 tuần'], ['50-day avg', '50 日平均', '50 日均價', 'TB 50 ngày'], ['200-day avg', '200 日平均', '200 日均價', 'TB 200 ngày'],
    ['3 months', '3 個月', '3 個月', '3 tháng'], ['RSI', 'RSI', 'RSI', 'RSI'], ['Daily move (ATR)', '每日波幅 (ATR)', '每日波動 (ATR)', 'Biên độ mỗi ngày (ATR)'], ['Beta', 'Beta 值', 'Beta 值', 'Beta'],
    ['Support', '支持位', '支撐', 'Hỗ trợ'], ['Resistance', '阻力位', '壓力', 'Kháng cự'], ['Market cap', '市值', '市值', 'Vốn hóa'], ['Avg volume', '平均成交量', '平均成交量', 'KL trung bình'],
    ['Moves after recent reports:', '最近幾次業績後嘅波動：', '近期財報後的波動：', 'Biến động sau mấy lần báo cáo gần đây:'], ['Next date not supplied.', '未有下次日期。', '尚無下次日期。', 'Chưa có ngày kế tiếp.'],
    ['Sample data: no real results.', '示範數據：唔係真實業績。', '範例資料：非真實財報。', 'Dữ liệu mẫu: không phải kết quả thật.'],
    ['today', '今日', '今日', 'hôm nay'], ['sample ticks', '模擬報價', '模擬報價', 'giá mô phỏng'], ['waiting for trades', '等緊成交', '等待成交', 'đang chờ khớp lệnh'], ['market closed', '已收市', '已收盤', 'đã đóng cửa'],
    ['Market open · live', '開市中 · 即時', '開盤中 · 即時', 'Đang mở cửa · trực tiếp'], ['Market closed', '已收市', '已收盤', 'Đã đóng cửa'],
    ['Loading today’s prices…', '載入緊今日價格…', '正在載入今日價格…', 'Đang tải giá hôm nay…'], ['No trading yet today', '今日仲未有成交', '今日尚未交易', 'Hôm nay chưa có giao dịch'],
    // about / company
    ['Technology', '科技', '科技', 'Công nghệ'], ['Banking', '銀行', '銀行', 'Ngân hàng'], ['Banks', '銀行', '銀行', 'Ngân hàng'], ['Financial Services', '金融服務', '金融服務', 'Dịch vụ tài chính'], ['Insurance', '保險', '保險', 'Bảo hiểm'],
    ['Energy', '能源', '能源', 'Năng lượng'], ['Oil & Gas', '石油同天然氣', '石油與天然氣', 'Dầu khí'], ['Retail', '零售', '零售', 'Bán lẻ'], ['Semiconductors', '半導體', '半導體', 'Bán dẫn'], ['Pharmaceuticals', '製藥', '製藥', 'Dược phẩm'], ['Biotechnology', '生物科技', '生物科技', 'Công nghệ sinh học'],
    ['Media', '媒體', '媒體', 'Truyền thông'], ['Telecommunication', '電訊', '電信', 'Viễn thông'], ['Utilities', '公用事業', '公用事業', 'Tiện ích'], ['Metals & Mining', '金屬同採礦', '金屬與採礦', 'Kim loại và khai khoáng'], ['Automobiles', '汽車', '汽車', 'Ô tô'], ['Real Estate', '地產', '房地產', 'Bất động sản'],
    ['Road & Rail', '鐵路同公路運輸', '鐵公路運輸', 'Vận tải đường bộ và đường sắt'], ['Food Products', '食品', '食品', 'Thực phẩm'], ['Aerospace & Defense', '航空航天同國防', '航太與國防', 'Hàng không và quốc phòng'], ['Health Care', '醫療保健', '醫療保健', 'Y tế'], ['Chemicals', '化工', '化工', 'Hóa chất'],
    ['Exchange', '交易所', '交易所', 'Sàn'], ['Listed since', '上市日期', '上市日期', 'Niêm yết từ'], ['Country', '國家', '國家', 'Quốc gia'], ['Industry', '行業', '產業', 'Ngành'],
    ['Employees', '員工人數', '員工人數', 'Nhân viên'], ['Currency', '貨幣', '幣別', 'Tiền tệ'], ['Shares', '股數', '股數', 'Số cổ phiếu'], ['Company website →', '公司網站 →', '公司網站 →', 'Trang web công ty →'],
    ['From', '來源：', '來源：', 'Nguồn:'], ['Fundamentals', '基本面', '基本面', 'Cơ bản'], ['How the business itself is doing.', '公司本身做成點。', '公司本身的經營狀況。', 'Tình hình kinh doanh của công ty.'],
    ['P/E ratio', '市盈率', '本益比', 'Hệ số P/E'], ['What investors pay per $1 of yearly profit. Higher means more growth is expected.', '投資者為每 $1 年利潤畀幾多錢。越高即係市場預期增長越多。', '投資人為每 $1 年獲利付出的價格。越高代表市場預期成長越多。', 'Nhà đầu tư trả bao nhiêu cho mỗi $1 lợi nhuận một năm. Càng cao là thị trường càng kỳ vọng tăng trưởng.'],
    ['Earnings per share', '每股盈利', '每股盈餘', 'Lợi nhuận mỗi cổ phiếu'], ['Profit per share over the last 12 months.', '過去 12 個月每股賺幾多。', '過去 12 個月每股獲利。', 'Lợi nhuận mỗi cổ phiếu trong 12 tháng qua.'],
    ['Revenue growth', '收入增長', '營收成長', 'Tăng trưởng doanh thu'], ['Sales vs the same period a year ago.', '同去年同期比較嘅銷售。', '與去年同期相比的營收。', 'Doanh số so với cùng kỳ năm ngoái.'],
    ['Profit margin', '利潤率', '淨利率', 'Biên lợi nhuận'], ['How many cents of each sales dollar end up as profit.', '每 $1 銷售最後有幾多仙係利潤。', '每 $1 營收最後有幾分變成獲利。', 'Mỗi $1 doanh thu còn lại bao nhiêu xu lợi nhuận.'],
    ['Return on equity', '股東權益回報率', '股東權益報酬率', 'Lợi nhuận trên vốn'], ['Profit made on shareholders’ money.', '用股東啲錢賺到幾多利潤。', '用股東資金賺到的獲利。', 'Lợi nhuận làm ra từ tiền của cổ đông.'],
    ['Dividend yield', '股息率', '殖利率', 'Tỷ suất cổ tức'], ['Yearly cash paid to shareholders, as % of the price.', '每年派畀股東嘅現金，佔股價嘅百分比。', '每年發給股東的現金，占股價的百分比。', 'Tiền mặt trả cho cổ đông mỗi năm, tính theo % giá.'], ['None', '冇', '無', 'Không có'],
    ['Debt to equity', '負債權益比', '負債權益比', 'Nợ trên vốn'], ['Debt compared with shareholders’ money. Above 2 is a lot.', '負債同股東資金比較。高過 2 就算多。', '負債與股東資金的比例，高於 2 就算偏高。', 'Nợ so với tiền của cổ đông. Trên 2 là nhiều.'],
    ['1-year return', '1 年回報', '1 年報酬', 'Lợi nhuận 1 năm'], ['How much the share price changed over 12 months.', '過去 12 個月股價變咗幾多。', '過去 12 個月股價變動多少。', 'Giá cổ phiếu thay đổi bao nhiêu trong 12 tháng.'],
    ['Fundamentals, analysts, insiders and competitors', '基本面、分析師、內部人士同競爭對手', '基本面、分析師、內部人與競爭對手', 'Cơ bản, chuyên gia, người nội bộ và đối thủ'],
    ['These appear once live data is connected in Settings.', '喺設定連接即時數據之後就會顯示。', '在設定中連接即時資料後就會顯示。', 'Mấy mục này sẽ hiện khi kết nối dữ liệu trực tiếp trong Cài đặt.'],
    ['What analysts say', '分析師點睇', '分析師怎麼看', 'Chuyên gia nói gì'], ['Strong buy', '強烈買入', '強力買進', 'Mua mạnh'], ['Buy', '買入', '買進', 'Mua'], ['Hold', '持有', '持有', 'Giữ'], ['Sell', '賣出', '賣出', 'Bán'], ['Strong sell', '強烈賣出', '強力賣出', 'Bán mạnh'],
    ['Analysts are often wrong and rarely say sell. Treat this as one opinion.', '分析師成日估錯，又好少話賣。當佢係其中一個意見就得。', '分析師常常出錯，也很少建議賣出，把它當成一種意見就好。', 'Chuyên gia hay đoán sai và ít khi khuyên bán. Coi đây là một ý kiến thôi nha.'],
    ['Average price target', '平均目標價', '平均目標價', 'Giá mục tiêu trung bình'],
    ['Insider trades', '內部人士買賣', '內部人交易', 'Giao dịch nội bộ'], ["Executives and directors buying or selling their own company's shares, last 4 months.", '過去 4 個月，高層同董事買賣自己公司股票嘅紀錄。', '過去 4 個月，高階主管與董事買賣自家公司股票的紀錄。', 'Lãnh đạo và giám đốc mua bán cổ phiếu công ty mình trong 4 tháng qua.'],
    ['Bought', '買入', '買進', 'Đã mua'], ['Sold', '賣出', '賣出', 'Đã bán'],
    ['Insiders sell for many reasons (taxes, houses). Buying with their own money is the more telling signal.', '內部人士賣股有好多原因（交稅、買樓）。用自己錢買入先係更有意義嘅訊號。', '內部人賣股原因很多（繳稅、買房），用自己的錢買進才是更有意義的訊號。', 'Người nội bộ bán vì nhiều lý do (đóng thuế, mua nhà). Họ bỏ tiền túi ra mua mới là tín hiệu đáng chú ý.'],
    ['No insider trades reported in the last 4 months.', '過去 4 個月冇內部人士買賣紀錄。', '過去 4 個月沒有內部人交易紀錄。', '4 tháng qua không có giao dịch nội bộ.'],
    ['Competitors', '競爭對手', '競爭對手', 'Đối thủ'], ['Earnings history', '業績紀錄', '財報紀錄', 'Lịch sử lợi nhuận'], ['Next report', '下次業績', '下次財報', 'Báo cáo kế tiếp'],
    ['Profit per share:', '每股盈利：', '每股盈餘：', 'Lợi nhuận mỗi CP:'], ['expected vs', '預期 vs', '預期 vs', 'dự kiến so với'], ['beat /', '勝預期 /', '優於預期 /', 'vượt /'], ['missed.', '遜預期。', '低於預期。', 'hụt.'],
    ['before the open', '開市前', '開盤前', 'trước giờ mở cửa'], ['after the close', '收市後', '收盤後', 'sau giờ đóng cửa'], ['expected EPS', '預期每股盈利', '預期每股盈餘', 'EPS dự kiến'], ['revenue', '收入', '營收', 'doanh thu'], ['updated', '更新於', '更新於', 'cập nhật'], ['+1 week', '+1 星期', '+1 週', '+1 tuần'], ['now', '而家', '現在', 'bây giờ'],
    ['Copied — paste it into Claude', '已複製——貼去 Claude', '已複製——貼到 Claude', 'Đã chép — dán vô Claude'], ['Select all and copy, then tap outside', '全選再複製，然後撳出面', '全選並複製，再點外面', 'Chọn hết rồi chép, sau đó chạm ra ngoài'],
    ['Live trades', '即時成交', '即時成交', 'Lệnh khớp trực tiếp'], ['Trades (simulated)', '成交（模擬）', '成交（模擬）', 'Lệnh khớp (mô phỏng)'], ['Price updates', '價格更新', '價格更新', 'Cập nhật giá'],
    ['Trades will appear here the moment they happen.', '一有成交就會即刻喺度顯示。', '一有成交就會立刻顯示在這裡。', 'Có lệnh khớp là hiện ở đây liền.'],
    ['The market is closed. Trades stream here from 9:30 to 4:00 New York time.', '已收市。紐約時間 9:30 至 4:00 會喺度顯示成交。', '已收盤。紐約時間 9:30 到 4:00 會在這裡顯示成交。', 'Thị trường đã đóng cửa. Lệnh khớp hiện ở đây từ 9:30 tới 4:00 giờ New York.'],
    ['Company news appears once live data is connected.', '連接即時數據之後就會顯示公司新聞。', '連接即時資料後會顯示公司新聞。', 'Tin công ty sẽ hiện khi kết nối dữ liệu trực tiếp.'],
    ['No news in the past two weeks.', '過去兩個星期冇新聞。', '過去兩週沒有新聞。', 'Hai tuần qua không có tin.'], ['News unavailable.', '暫時睇唔到新聞。', '目前無法取得新聞。', 'Chưa lấy được tin.'],
    ['Translate', '翻譯', '翻譯', 'Dịch'],
    ['Second opinions, full financials and official filings. Opens in a new tab.', '第二意見、完整財務數據同官方文件。會開新分頁。', '第二意見、完整財務資料與官方文件，會開新分頁。', 'Ý kiến khác, báo cáo tài chính đầy đủ và hồ sơ chính thức. Mở trong tab mới.'],
    ['Quote, financials and news', '報價、財務同新聞', '報價、財務與新聞', 'Giá, tài chính và tin tức'], ['Simple quote and comparisons', '簡單報價同比較', '簡單報價與比較', 'Giá đơn giản và so sánh'], ['Interactive chart', '互動走勢圖', '互動走勢圖', 'Biểu đồ tương tác'],
    ['Snapshot, ratings and insider trades', '概覽、評級同內部人士買賣', '概覽、評等與內部人交易', 'Tổng quan, xếp hạng và giao dịch nội bộ'], ['SEC filings', 'SEC 文件', 'SEC 文件', 'Hồ sơ SEC'],
    ['Official reports: 10-K, 10-Q, 8-K, Form 4', '官方報告：10-K、10-Q、8-K、Form 4', '官方報告：10-K、10-Q、8-K、Form 4', 'Báo cáo chính thức: 10-K, 10-Q, 8-K, Form 4'],
    ['Quote, earnings date and short interest', '報價、業績日期同沽空數據', '報價、財報日期與放空數據', 'Giá, ngày báo cáo và lượng bán khống'], ['News and analyst estimates', '新聞同分析師預測', '新聞與分析師預估', 'Tin tức và dự báo chuyên gia'],
    ['Articles and earnings call transcripts', '文章同業績電話會議紀錄', '文章與法說會逐字稿', 'Bài viết và biên bản họp báo cáo'], ['Next earnings date and expectations', '下次業績日期同預期', '下次財報日期與預期', 'Ngày báo cáo tới và kỳ vọng'],
    ['What traders are saying (noisy)', '啲炒家講緊乜（好嘈）', '交易者在說什麼（雜訊多）', 'Dân trade đang nói gì (nhiều tạp âm)'], ['News search', '搜尋新聞', '搜尋新聞', 'Tìm tin'], ['Headlines from every outlet', '各大媒體頭條', '各家媒體頭條', 'Tin từ mọi nguồn'],
    ['The exchange’s own quote and company page', '交易所自己嘅報價同公司頁面', '交易所官方報價與公司頁面', 'Trang giá và công ty của chính sàn'], ['Canadian coverage and analyst views', '加拿大報道同分析師觀點', '加拿大報導與分析師觀點', 'Tin Canada và nhận định chuyên gia'],
    ['Simple quote and news', '簡單報價同新聞', '簡單報價與新聞', 'Giá đơn giản và tin tức'], ['SEDAR+ filings', 'SEDAR+ 文件', 'SEDAR+ 文件', 'Hồ sơ SEDAR+'],

    // ---- predictions
    ["A forecast that teaches itself. It replays the last two years one day at a time: it predicts every stock's next week using only what was known that day, then checks the real price, measures how far off it was and corrects itself. It keeps doing this every day with live prices and the mood of news headlines.",
      '一個識自學嘅預測。佢逐日重播過去兩年：每日只用當日知道嘅資料預測每隻股票下星期嘅走勢，然後對返真實價格，量度差幾遠再自我修正。之後每日都會用即時價格同新聞頭條嘅情緒繼續咁做。',
      '一個會自我學習的預測。它逐日重播過去兩年：每天只用當天已知的資料預測每檔股票下週的走勢，再比對真實價格、計算誤差並自我修正。之後每天都會用即時價格與新聞頭條的情緒持續這樣做。',
      'Một dự đoán tự học. Nó chạy lại hai năm qua từng ngày một: mỗi ngày chỉ dùng thông tin biết được hôm đó để đoán tuần tới của từng mã, rồi so với giá thật, đo coi lệch bao nhiêu và tự sửa. Ngày nào nó cũng làm vậy với giá trực tiếp và không khí của tin tức.'],
    ['Add a stock to predict', '加股票嚟預測', '新增要預測的股票', 'Thêm cổ phiếu để dự đoán'],
    ['US stocks or any stock on the Toronto Stock Exchange (TSX) or TSX Venture. It joins your watchlist and the model starts learning it.', '美股，或者多倫多證券交易所（TSX）同 TSX 創業板任何股票。會加入你嘅觀察名單，模型會開始學習佢。', '美股，或多倫多證券交易所（TSX）與 TSX 創業板的任何股票。會加入你的觀察清單，模型也會開始學習它。', 'Cổ phiếu Mỹ hoặc bất kỳ mã nào trên sàn Toronto (TSX) hay TSX Venture. Mã sẽ vô danh sách theo dõi và mô hình bắt đầu học nó.'],
    ['US', '美國', '美國', 'Mỹ'], ['TSX', 'TSX', 'TSX', 'TSX'], ['TSX Venture', 'TSX 創業板', 'TSX 創業板', 'TSX Venture'], ['Add', '加入', '新增', 'Thêm'],
    ['Ticker, e.g. SHOP or RCI.B', '代號，例如 SHOP 或 RCI.B', '代號，例如 SHOP 或 RCI.B', 'Mã, ví dụ SHOP hoặc RCI.B'], ['Ticker to add', '要加入嘅代號', '要新增的代號', 'Mã cần thêm'],
    ['Type a ticker first.', '請先輸入代號。', '請先輸入代號。', 'Gõ mã trước nha.'], ['TSX stocks ready to add in one tap:', '一撳就加到嘅 TSX 股票：', '一鍵即可新增的 TSX 股票：', 'Cổ phiếu TSX thêm được bằng một chạm:'],
    ['Teaching the model…', '訓練緊模型…', '正在訓練模型…', 'Đang dạy mô hình…'], ['Replaying history…', '重播緊歷史…', '正在重播歷史資料…', 'Đang chạy lại lịch sử…'], ['Waiting for price history…', '等緊歷史價格…', '等待歷史價格…', 'Đang chờ lịch sử giá…'],
    ['Price it expects', '預期價格', '預期價格', 'Giá dự kiến'], ['Likely range', '可能範圍', '可能區間', 'Khoảng dự kiến'], ['How sure', '有幾肯定', '把握程度', 'Mức chắc chắn'], ['News mood, last 3 days', '過去 3 日新聞情緒', '近 3 天新聞情緒', 'Không khí tin tức 3 ngày qua'],
    ['Coin flip', '五五波', '五五波', 'Năm ăn năm thua'], ['Slight lean up', '略為偏升', '略微偏多', 'Hơi nghiêng lên'], ['Slight lean down', '略為偏跌', '略微偏空', 'Hơi nghiêng xuống'], ['Leans up', '偏向升', '偏向上漲', 'Nghiêng lên'], ['Leans down', '偏向跌', '偏向下跌', 'Nghiêng xuống'],
    ['no news', '冇新聞', '無新聞', 'không có tin'], ['positive', '正面', '正面', 'tích cực'], ['negative', '負面', '負面', 'tiêu cực'], ['mixed', '好壞參半', '好壞參半', 'lẫn lộn'],
    ['Actual price', '實際價格', '實際價格', 'Giá thực tế'], ['What it predicted a week before', '一星期前嘅預測', '一週前的預測', 'Dự đoán từ một tuần trước'], ['Next week, likely range (8 in 10)', '下星期可能範圍（十次有八次）', '下週可能區間（十次中八次）', 'Tuần tới, khoảng dự kiến (8 trên 10 lần)'],
    ['Is it learning?', '佢有冇學到嘢？', '它有在學習嗎？', 'Nó có đang học không?'], ['Yes.', '有。', '有。', 'Có.'], ['Not really.', '唔算有。', '不太算。', 'Chưa hẳn.'], ['No, not right now.', '暫時冇。', '目前沒有。', 'Hiện thì chưa.'],
    ['It is about as good as guessing the usual move. That is normal: most of next week’s price is noise.', '佢同估「平時嘅波動」差唔多準。咁係正常嘅：下星期嘅價格大部分都係雜訊。', '它和猜「平常的漲跌」差不多準。這很正常：下週股價大多是雜訊。', 'Nó chỉ ngang với đoán theo mức biến động thường ngày. Vậy là bình thường: giá tuần tới phần lớn là nhiễu.'],
    ["Model's average miss", '模型平均誤差', '模型平均誤差', 'Sai số trung bình của mô hình'], ['Guessing the usual move', '估平時嘅波動', '猜平常的漲跌', 'Đoán theo mức thường ngày'],
    ['Lower is better. When the blue line sits under the grey one, the model is beating simple guessing.', '越低越好。藍線喺灰線下面，即係模型贏咗簡單估算。', '越低越好。藍線在灰線下方，代表模型勝過單純猜測。', 'Càng thấp càng tốt. Khi đường xanh nằm dưới đường xám là mô hình đang hơn cách đoán đơn giản.'],
    ['What it learned', '佢學到乜', '它學到什麼', 'Nó học được gì'],
    ['How much each input moves the forecast. Green: when this is high, it expects the price to rise. Red: when it is high, it expects a fall.', '每個因素對預測嘅影響。綠色：呢個數值高，佢預期會升。紅色：數值高，佢預期會跌。', '每個因素對預測的影響。綠色：數值高時預期上漲。紅色：數值高時預期下跌。', 'Mỗi yếu tố ảnh hưởng dự đoán bao nhiêu. Xanh: chỉ số này cao thì nó đoán giá lên. Đỏ: cao thì nó đoán giá rớt.'],
    ['Price vs 200-day average', '股價對 200 日平均線', '股價相對 200 日均線', 'Giá so với TB 200 ngày'], ['Price vs 50-day average', '股價對 50 日平均線', '股價相對 50 日均線', 'Giá so với TB 50 ngày'], ['Beating the S&P 500 (1 month)', '跑贏標普 500（1 個月）', '勝過標普 500（1 個月）', 'Hơn S&P 500 (1 tháng)'],
    ['Last week’s move', '上星期嘅升跌', '上週漲跌', 'Biến động tuần trước'], ['Last month’s move', '上個月嘅升跌', '上月漲跌', 'Biến động tháng trước'], ['RSI (stretched up or down)', 'RSI（超買或超賣）', 'RSI（過熱或超跌）', 'RSI (quá mua hay quá bán)'], ['How jumpy it is', '波動有幾大', '波動程度', 'Mức độ dao động'],
    ['Trading volume vs normal', '成交量對比平時', '成交量相對平常', 'Khối lượng so với thường ngày'], ['S&P 500 trend', '標普 500 趨勢', '標普 500 趨勢', 'Xu hướng S&P 500'], ['Company news mood', '公司新聞情緒', '公司新聞情緒', 'Không khí tin công ty'], ['Amount of company news', '公司新聞數量', '公司新聞數量', 'Lượng tin công ty'], ['Market news mood', '市場新聞情緒', '市場新聞情緒', 'Không khí tin thị trường'],
    ['Next week, every stock', '下星期，每隻股票', '下週，每檔股票', 'Tuần tới, từng cổ phiếu'],
    ['Tap a row to chart it. “Its record” is how often it got this stock\'s direction right over the last year.', '撳一行就會畫圖。「佢嘅紀錄」係過去一年估中呢隻股票方向嘅比率。', '點一列即可畫圖。「它的紀錄」是過去一年猜對這檔股票方向的比率。', 'Chạm một dòng để vẽ biểu đồ. “Thành tích” là tỷ lệ nó đoán đúng hướng mã này trong năm qua.'],
    ['Stock', '股票', '股票', 'Cổ phiếu'], ['Now', '而家', '現在', 'Hiện tại'], ['Next week', '下星期', '下週', 'Tuần tới'], ['Range', '範圍', '區間', 'Khoảng'], ['Lean', '傾向', '傾向', 'Xu hướng'], ['News', '新聞', '新聞', 'Tin'], ['Its record', '佢嘅紀錄', '它的紀錄', 'Thành tích'],
    ['Real-world scorecard', '真實成績表', '真實成績單', 'Bảng điểm thực tế'],
    ['Every day this site is open, each forecast is saved in this browser and graded against the real price a week later.', '每日打開呢個網站，每個預測都會儲存喺呢個瀏覽器，一星期後同真實價格對比評分。', '每天開啟本網站時，每筆預測都會存在這個瀏覽器，一週後與真實價格比對評分。', 'Mỗi ngày mở trang, từng dự đoán được lưu trong trình duyệt này và chấm điểm với giá thật sau một tuần.'],
    ['Nothing to grade yet. The first grades arrive a week after your first visit.', '暫時未有嘢評分。第一次評分會喺你第一次瀏覽之後一星期出現。', '目前還沒有可評分的項目。第一次評分會在你首次造訪一週後出現。', 'Chưa có gì để chấm. Điểm đầu tiên có sau lần ghé đầu tiên một tuần.'],
    ['Made', '預測日', '預測日', 'Ngày dự đoán'], ['Predicted', '預測', '預測', 'Dự đoán'], ['Actual', '實際', '實際', 'Thực tế'], ['Off by', '差咗', '誤差', 'Lệch'],
    ['Rule-based leans', '規則型傾向', '規則型傾向', 'Xu hướng theo quy tắc'],
    ["A second, fixed opinion from the desk's rules: trend, strength against the S&P 500, momentum and how stretched it is. It doesn't learn. It's there to compare with the model.", '分析台規則畀嘅第二個固定意見：趨勢、相對標普 500 嘅強弱、動力同超買超賣程度。佢唔會學習，係用嚟同模型比較。', '分析台規則給的第二個固定意見：趨勢、相對標普 500 的強弱、動能與過熱程度。它不會學習，用來和模型比較。', 'Ý kiến thứ hai cố định theo quy tắc: xu hướng, sức mạnh so với S&P 500, đà tăng và mức quá đà. Nó không học, chỉ để so với mô hình.'],
    ['Loading…', '載入緊…', '載入中…', 'Đang tải…'], ['Leaning up', '偏向升', '偏多', 'Nghiêng lên'], ['Leaning down', '偏向跌', '偏空', 'Nghiêng xuống'],
    ['Nothing leans clearly up right now.', '暫時冇股票明顯偏向升。', '目前沒有明顯偏多的股票。', 'Hiện chưa có mã nào nghiêng lên rõ ràng.'], ['Nothing leans clearly down right now.', '暫時冇股票明顯偏向跌。', '目前沒有明顯偏空的股票。', 'Hiện chưa có mã nào nghiêng xuống rõ ràng.'],
    ['No clear lean', '冇明顯傾向', '沒有明顯傾向', 'Không nghiêng rõ'], ['Mixed signals. Doing nothing is a fine choice here.', '訊號混亂。乜都唔做都係好選擇。', '訊號分歧，什麼都不做也是好選擇。', 'Tín hiệu lẫn lộn. Đứng ngoài là lựa chọn ổn.'], ['None.', '冇。', '無。', 'Không có.'],
    ['Your track record', '你嘅成績', '你的成績', 'Thành tích của bạn'], ['Each lean is saved in this browser once a day, then checked against the real price a week later.', '每個傾向每日喺呢個瀏覽器儲存一次，一星期後同真實價格對比。', '每個傾向每天在這個瀏覽器儲存一次，一週後與真實價格比對。', 'Mỗi xu hướng được lưu trong trình duyệt này mỗi ngày, rồi so với giá thật sau một tuần.'],
    ['No leans are a week old yet.', '暫時未有傾向夠一星期。', '還沒有滿一週的傾向。', 'Chưa có xu hướng nào đủ một tuần.'], ['Right', '啱', '對', 'Đúng'], ['Wrong', '錯', '錯', 'Sai'], ['Up', '升', '漲', 'Lên'], ['Down', '跌', '跌', 'Xuống'],
    ['How the score works', '評分點計', '評分方式', 'Cách chấm điểm'], ['Long-term trend · ×2', '長期趨勢 · ×2', '長期趨勢 · ×2', 'Xu hướng dài hạn · ×2'], ['Is the price above a rising 200-day average?', '股價係咪喺上升緊嘅 200 日平均線之上？', '股價是否在上升中的 200 日均線之上？', 'Giá có nằm trên đường TB 200 ngày đang đi lên không?'],
    ['50-day trend · ×2', '50 日趨勢 · ×2', '50 日趨勢 · ×2', 'Xu hướng 50 ngày · ×2'], ['Same question for the last ~2.5 months. If the two trends disagree, there is no call.', '同一個問題，睇過去大約 2.5 個月。兩個趨勢唔一致就唔作判斷。', '同樣的問題，看最近約 2.5 個月。兩個趨勢不一致就不下判斷。', 'Câu hỏi y vậy cho khoảng 2,5 tháng gần đây. Hai xu hướng không khớp thì không kết luận.'],
    ['Beating the market · up to ±2', '跑贏大市 · 最多 ±2', '勝過大盤 · 最多 ±2', 'Hơn thị trường · tối đa ±2'], ['The last 3 months against the S&P 500, adjusted for how jumpy the stock is.', '過去 3 個月對比標普 500，按股票波動程度調整。', '近 3 個月與標普 500 比較，並依股票波動程度調整。', '3 tháng qua so với S&P 500, có điều chỉnh theo độ dao động của mã.'],
    ['Momentum · up to ±1', '動力 · 最多 ±1', '動能 · 最多 ±1', 'Đà tăng · tối đa ±1'], ["The last month's move, adjusted the same way.", '上個月嘅升跌，用同樣方法調整。', '上個月的漲跌，以相同方式調整。', 'Biến động tháng trước, điều chỉnh cùng cách.'],
    ['Stretched? · ±1', '超買超賣？ · ±1', '過熱或超跌？ · ±1', 'Quá đà? · ±1'], ['RSI above 75 subtracts, below 25 adds.', 'RSI 高過 75 扣分，低過 25 加分。', 'RSI 高於 75 扣分，低於 25 加分。', 'RSI trên 75 bị trừ, dưới 25 được cộng.'], ['The lean', '傾向', '傾向', 'Xu hướng'],
    ['+3 or more leans up, −3 or less leans down. Earnings within the week are flagged, and lagging the market into earnings removes the call.', '+3 或以上偏升，−3 或以下偏跌。一星期內公佈業績會標示出嚟，業績前跑輸大市就取消判斷。', '+3 以上偏多，−3 以下偏空。一週內公布財報會標示，財報前落後大盤則取消判斷。', '+3 trở lên là nghiêng lên, −3 trở xuống là nghiêng xuống. Có báo cáo trong tuần sẽ được đánh dấu, và nếu thua thị trường trước báo cáo thì bỏ kết luận.'],
    ['“Right before” is a walk-forward test: on every day of roughly the last year, the score used only what was known that day, then was checked a week later. Compare it with “rose anyway”, how often the stock went up in any week.', '「以前啱」係前進式測試：過去大約一年每一日，評分只用當日知道嘅資料，一星期後再檢查。同「本身都升」比較，即係隻股票任何一個星期升嘅比率。', '「過去正確率」是前進式測試：約過去一年的每一天，評分只用當天已知的資料，一週後再檢查。請和「本來就漲」比較，也就是這檔股票任一週上漲的比率。', '“Đúng trước đây” là kiểm tra tiến tới: mỗi ngày trong khoảng một năm qua, điểm chỉ dùng thông tin biết được hôm đó, rồi kiểm tra sau một tuần. So với “vốn tự lên”, tức tỷ lệ mã tăng trong một tuần bất kỳ.'],
    ['Look around · Home', '周圍睇睇 · 主頁', '四處看看 · 首頁', 'Xem quanh · Trang chủ'],
    // why phrases (rule-based reasons)
    ['long-term trend up', '長期趨勢向上', '長期趨勢向上', 'xu hướng dài hạn đi lên'], ['long-term trend down', '長期趨勢向下', '長期趨勢向下', 'xu hướng dài hạn đi xuống'], ['long-term trend flat', '長期趨勢橫行', '長期趨勢持平', 'xu hướng dài hạn đi ngang'],
    ['50-day trend up', '50 日趨勢向上', '50 日趨勢向上', 'xu hướng 50 ngày đi lên'], ['50-day trend down', '50 日趨勢向下', '50 日趨勢向下', 'xu hướng 50 ngày đi xuống'], ['50-day trend flat', '50 日趨勢橫行', '50 日趨勢持平', 'xu hướng 50 ngày đi ngang'],
    ['beating the S&P 500', '跑贏標普 500', '勝過標普 500', 'hơn S&P 500'], ['lagging the S&P 500', '跑輸標普 500', '落後標普 500', 'thua S&P 500'], ['beating the TSX 60', '跑贏多倫多 60 指數', '勝過多倫多 60 指數', 'hơn TSX 60'], ['lagging the TSX 60', '跑輸多倫多 60 指數', '落後多倫多 60 指數', 'thua TSX 60'],
    ['strong last month', '上個月強勢', '上月強勢', 'tháng trước mạnh'], ['weak last month', '上個月弱勢', '上月弱勢', 'tháng trước yếu'],
    ['lagging the market into earnings, so no call', '業績前跑輸大市，所以唔作判斷', '財報前落後大盤，因此不下判斷', 'thua thị trường trước báo cáo nên không kết luận'],
    ['long and short trends disagree, so no call', '長短期趨勢唔一致，所以唔作判斷', '長短期趨勢不一致，因此不下判斷', 'xu hướng dài và ngắn không khớp nên không kết luận'], ['under 200 days of history', '歷史數據少過 200 日', '歷史資料不足 200 天', 'lịch sử chưa đủ 200 ngày'],
    ['up', '向上', '向上', 'lên'], ['down', '向下', '向下', 'xuống'], ['above', '高於', '高於', 'trên'], ['below', '低於', '低於', 'dưới'], ['beating', '跑贏', '勝過', 'hơn'], ['lagging', '跑輸', '落後', 'thua'],
    ['SPY', 'SPY', 'SPY', 'SPY'], ['the TSX 60', '多倫多 60 指數', '多倫多 60 指數', 'TSX 60'], ['the S&P 500', '標普 500', '標普 500', 'S&P 500'],

    // ---- plan
    ['Decide where you\'d get out and how much to buy before you spend anything. Four quick steps.', '用錢之前，先決定幾時離場同買幾多。四個簡單步驟。', '花錢之前，先決定何時出場與買多少。四個簡單步驟。', 'Trước khi xuống tiền, quyết định chỗ thoát và mua bao nhiêu. Bốn bước nhanh.'],
    ['Which stock?', '邊隻股票？', '哪一檔股票？', 'Cổ phiếu nào?'], ['Buy or sell short?', '買入定沽空？', '買進還是放空？', 'Mua hay bán khống?'], ['Sell short', '沽空', '放空', 'Bán khống'],
    ["Selling short means betting on a fall, and losses have no ceiling. Skip it while you're learning.", '沽空即係賭佢跌，蝕錢冇上限。學緊嘅時候唔好掂。', '放空就是押注下跌，虧損沒有上限。學習階段先別碰。', 'Bán khống là đặt cược giá rớt, và lỗ không có giới hạn. Đang học thì bỏ qua nha.'],
    ['Account size ($)', '戶口資金 ($)', '帳戶資金 ($)', 'Quy mô tài khoản ($)'], ['Holding for (trading days)', '持有日數（交易日）', '持有天數（交易日）', 'Giữ trong (ngày giao dịch)'], ['Risk per trade:', '每單風險：', '每筆風險：', 'Rủi ro mỗi lệnh:'],
    ["The most you'd lose if the stop is hit. 1% is a good start.", '觸發止蝕時最多蝕嘅金額。1% 係好嘅開始。', '觸發停損時最多損失的金額。1% 是不錯的起點。', 'Số tiền tối đa bạn mất nếu chạm cắt lỗ. 1% là khởi đầu tốt.'],
    ['Entry price ($)', '入市價 ($)', '進場價 ($)', 'Giá vào ($)'], ['Stop-loss ($)', '止蝕價 ($)', '停損價 ($)', 'Giá cắt lỗ ($)'], ['The stop is suggested from the chart. Change it only if you have a reason.', '止蝕位係根據走勢圖建議嘅。有原因先好改。', '停損點是依走勢圖建議的，有理由才修改。', 'Điểm cắt lỗ được gợi ý từ biểu đồ. Chỉ sửa khi có lý do.'],
    ['Pick a stock to see your plan.', '揀隻股票睇你嘅計劃。', '選一檔股票查看你的計畫。', 'Chọn một mã để coi kế hoạch.'], ['Get a second opinion', '聽多個意見', '聽聽第二意見', 'Hỏi thêm ý kiến'],
    ['Write why you want this trade. The desk will argue against it.', '寫低你點解想做呢單交易，分析台會同你唱反調。', '寫下你想做這筆交易的理由，分析台會提出反方論點。', 'Viết lý do bạn muốn vô lệnh này. Hệ thống sẽ phản biện lại.'],
    ['My reason', '我嘅理由', '我的理由', 'Lý do của tôi'], ['Argue against it', '同我唱反調', '提出反方論點', 'Phản biện đi'],
    ['e.g. Earnings beat, the trend is up and it\'s beating the S&P 500', '例如：業績勝預期，趨勢向上，仲跑贏標普 500', '例如：財報優於預期、趨勢向上，而且勝過標普 500', 'ví dụ: Lợi nhuận vượt dự báo, xu hướng đi lên và đang hơn S&P 500'], ['e.g. AAPL', '例如 AAPL', '例如 AAPL', 'ví dụ AAPL'],
    ['Better to wait', '最好等等', '最好先觀望', 'Nên chờ thêm'], ['First target', '第一目標', '第一目標', 'Mục tiêu đầu'], ['The rest', '其餘', '其餘部分', 'Phần còn lại'], ['Get out now if', '出現以下情況即刻走', '出現以下情況立即出場', 'Thoát ngay nếu'], ['Copy plan', '複製計劃', '複製計畫', 'Chép kế hoạch'],
    ['Fill in your account size, entry and stop.', '填寫你嘅戶口資金、入市價同止蝕價。', '請填入帳戶資金、進場價與停損價。', 'Điền quy mô tài khoản, giá vào và giá cắt lỗ.'], ['Check your stop', '檢查你嘅止蝕', '檢查你的停損', 'Kiểm tra điểm cắt lỗ'],
    ['The desk’s read is “wait for now”.', '分析台睇法係「暫時等等」。', '分析台觀點是「暫時觀望」。', 'Nhận định là “tạm thời chờ”.'],
    ['How much is at risk', '有幾多錢喺風險之中', '多少資金承受風險', 'Bao nhiêu tiền đang chịu rủi ro'], ['Hidden concentration', '隱藏嘅集中風險', '隱藏的集中風險', 'Tập trung ngầm'], ['Biggest single risk', '最大單一風險', '最大單一風險', 'Rủi ro lớn nhất'],
    ['Too many positions?', '持倉太多？', '部位太多？', 'Giữ quá nhiều mã?'], ['One change that helps most', '最有幫助嘅一個改變', '最有幫助的一個改變', 'Một thay đổi có ích nhất'],
    ['No single industry dominates.', '冇單一行業主導。', '沒有單一產業主導。', 'Không có ngành nào chiếm phần lớn.'], ['Leave it alone. Your risk looks reasonable.', '唔使郁。你嘅風險睇落合理。', '不必調整，你的風險看起來合理。', 'Cứ để vậy. Rủi ro của bạn có vẻ hợp lý.'], ['Unknown sector', '未知行業', '未知產業', 'Ngành chưa rõ'],
    ['The idea holds up. The case against it is mostly general risk.', '呢個想法企得住，反對理由大多係一般風險。', '這個想法站得住，反方理由大多是一般性風險。', 'Ý tưởng đứng vững. Lý do phản đối chủ yếu là rủi ro chung.'],
    ['The idea is weaker than it looked. Go smaller, or wait for a better entry.', '呢個想法冇睇落咁穩陣。買少啲，或者等更好嘅入市位。', '這個想法比看起來弱，買少一點，或等更好的進場點。', 'Ý tưởng yếu hơn tưởng. Vô ít lại, hoặc chờ điểm vào đẹp hơn.'],
    ['The idea did not survive. Leave it alone for now.', '呢個想法頂唔住，暫時唔好掂。', '這個想法沒通過考驗，暫時別碰。', 'Ý tưởng không trụ được. Tạm thời đừng đụng tới.'],
    ['The reason is one short line. If you cannot explain why the market is wrong, it is an opinion, not an edge.', '理由得一句。如果你講唔出點解市場錯，咁只係意見，唔係優勢。', '理由只有一句。如果說不出市場哪裡錯了，那只是意見，不是優勢。', 'Lý do chỉ có một dòng. Nếu không giải thích được vì sao thị trường sai, đó chỉ là ý kiến, không phải lợi thế.'],
    ['Stocks cannot be sold while the market is closed. Bad news overnight opens the stock wherever it opens, not at your stop.', '收咗市就賣唔到股票。隔夜有壞消息，開市價喺邊就喺邊，唔會喺你嘅止蝕位。', '收盤後無法賣股。隔夜有壞消息，開盤價在哪就是哪，不會停在你的停損點。', 'Đóng cửa rồi thì không bán được. Tin xấu qua đêm, giá mở cửa ở đâu là ở đó, không phải ở điểm cắt lỗ.'],
    ['A Fed decision or inflation report moves the whole market at once and can override any single-stock story.', '聯儲局決定或者通脹數據會一下子推動成個市場，蓋過任何單一股票嘅故事。', '聯準會決策或通膨數據會一次牽動整個市場，蓋過任何個股題材。', 'Quyết định của Fed hay số liệu lạm phát kéo cả thị trường cùng lúc, lấn át câu chuyện của từng mã.'],
    ['A report can gap it straight past your stop.', '業績可以令股價直接跳過你嘅止蝕位。', '財報可能讓股價直接跳空越過你的停損。', 'Một báo cáo có thể làm giá nhảy vượt qua điểm cắt lỗ.'],
    ['Good news or a market rally gaps it up overnight, past your stop.', '好消息或者大市急升，令佢隔夜跳空高開，衝過你嘅止蝕位。', '好消息或大盤大漲讓它隔夜跳空上漲，越過你的停損。', 'Tin tốt hay thị trường bật mạnh làm giá nhảy lên qua đêm, vượt điểm cắt lỗ.'],
    ['How far it has already moved, whether it is beating the index, and what the next earnings report could do.', '佢已經行咗幾遠、係咪跑贏指數，同埋下次業績可能帶嚟咩影響。', '它已經漲跌多少、是否勝過指數，以及下次財報可能造成什麼影響。', 'Nó đã chạy bao xa, có hơn chỉ số không, và báo cáo lợi nhuận tới có thể gây ra gì.'],
    ['That uptrends persist, and that one strong report can squeeze every short at once.', '上升趨勢會持續，而一份強勁業績可以一次過逼淡友平倉。', '上升趨勢會延續，一份強勁財報就能一次軋空所有空單。', 'Xu hướng tăng hay kéo dài, và một báo cáo mạnh có thể ép tất cả lệnh bán khống cùng lúc.'],
    ['Three strongest arguments against', '三個最強反對理由', '三個最強反方論點', 'Ba lý lẽ phản đối mạnh nhất'], ['Most likely way to lose money', '最可能蝕錢嘅情況', '最可能虧錢的情境', 'Cách dễ mất tiền nhất'],
    ["What you're probably ignoring", '你可能忽略咗嘅嘢', '你可能忽略的事', 'Điều bạn có thể đang bỏ qua'], ['The other side', '對家睇法', '對手的看法', 'Phía bên kia'], ['Verdict', '結論', '結論', 'Kết luận'], ['Conviction', '信心', '信心', 'Mức tin tưởng'],

    // ---- portfolio
    ['Saved only in this browser. Prices update live.', '只會儲存喺呢個瀏覽器。價格即時更新。', '只儲存在這個瀏覽器，價格即時更新。', 'Chỉ lưu trong trình duyệt này. Giá cập nhật trực tiếp.'],
    ['Total value', '總值', '總值', 'Tổng giá trị'], ['Holdings', '持股', '持股', 'Cổ phiếu đang giữ'], ['+ Add a stock', '+ 加股票', '+ 新增股票', '+ Thêm cổ phiếu'], ['Cash (% of account)', '現金（佔戶口 %）', '現金（占帳戶 %）', 'Tiền mặt (% tài khoản)'],
    ['Review my portfolio', '檢查我嘅投資組合', '檢視我的投資組合', 'Xem lại danh mục'], ['No holdings yet. Add the stocks you own to see your risk.', '未有持股。加入你持有嘅股票睇下風險。', '尚無持股。加入你持有的股票以查看風險。', 'Chưa có cổ phiếu. Thêm mấy mã bạn đang giữ để coi rủi ro.'],
    ['Ticker', '代號', '代號', 'Mã'], ['Shares owned', '持有股數', '持有股數', 'Số cổ phiếu'], ['Average cost ($)', '平均成本 ($)', '平均成本 ($)', 'Giá vốn TB ($)'], ['Stop ($, optional)', '止蝕 ($，可選)', '停損 ($，選填)', 'Cắt lỗ ($, không bắt buộc)'], ['Remove', '移除', '移除', 'Xóa'],

    // ---- learn
    ['New to investing? Start here', '投資新手？由呢度開始', '投資新手？從這裡開始', 'Mới đầu tư? Bắt đầu ở đây'],
    ["Stock Desk is a checklist that slows you down before you buy. It never trades for you. Most of the time the right answer is to wait, and that's fine.", 'Stock Desk 係一張檢查清單，令你買之前慢一慢。佢永遠唔會幫你落單。大部分時間正確答案都係等，咁係冇問題嘅。', 'Stock Desk 是一份檢查清單，讓你在買進前先慢下來。它不會替你下單。大多數時候正確答案是等待，這完全沒問題。', 'Stock Desk là danh sách kiểm tra giúp bạn chậm lại trước khi mua. Nó không bao giờ đặt lệnh giùm bạn. Phần lớn thời gian câu trả lời đúng là chờ, và vậy là ổn.'],
    ['Useful sites: news, charts, filings, calendars →', '實用網站：新聞、走勢圖、文件、日程 →', '實用網站：新聞、走勢圖、文件、行事曆 →', 'Trang hữu ích: tin tức, biểu đồ, hồ sơ, lịch →'],
    ['Your first trade, step by step', '你第一單交易，一步一步嚟', '你的第一筆交易，一步一步來', 'Lệnh đầu tiên, từng bước một'],
    ['Tap a stock to see its chart and the desk\'s read. “Wait” is the most common answer and often the right one.', '撳一隻股票睇走勢圖同分析台睇法。「等」係最常見嘅答案，通常都係啱嘅。', '點一檔股票查看走勢圖與分析台觀點。「等待」是最常見的答案，也常常是對的。', 'Chạm vô một mã để coi biểu đồ và nhận định. “Chờ” là câu trả lời thường gặp nhất và hay là đúng.'],
    ['Find ideas · Predictions', '搵靈感 · 預測', '找點子 · 預測', 'Tìm ý tưởng · Dự đoán'],
    ['Check “Is it learning?” first. Trust a forecast only when the model beats simple guessing, and a lean only when “right before” is clearly above “rose anyway”.', '先睇「佢有冇學到嘢？」。模型贏到簡單估算先好信佢嘅預測；「以前啱」明顯高過「本身都升」先好信個傾向。', '先看「它有在學習嗎？」。模型勝過單純猜測時才相信預測；「過去正確率」明顯高於「本來就漲」時才相信傾向。', 'Coi mục “Nó có đang học không?” trước. Chỉ tin dự đoán khi mô hình hơn cách đoán đơn giản, và chỉ tin xu hướng khi “đúng trước đây” cao rõ hơn “vốn tự lên”.'],
    ['Read the stock · stock page', '研究股票 · 股票頁', '研究股票 · 個股頁', 'Đọc cổ phiếu · trang cổ phiếu'], ["Check the trend, whether it's beating the S&P 500, and when earnings are due.", '睇趨勢、係咪跑贏標普 500，同幾時公佈業績。', '看趨勢、是否勝過標普 500，以及何時公布財報。', 'Coi xu hướng, có hơn S&P 500 không, và khi nào báo cáo lợi nhuận.'],
    ['Plan it · Plan a trade', '計劃 · 計劃交易', '規劃 · 規劃交易', 'Lên kế hoạch · Kế hoạch'], ['Get your stop, your target and exactly how many shares to buy so a loss costs about 1% of your account.', '計出止蝕位、目標價同準確要買幾多股，令蝕錢時大約只係蝕戶口 1%。', '算出停損、目標價與要買的股數，讓虧損大約只占帳戶 1%。', 'Có điểm cắt lỗ, mục tiêu và đúng số cổ phiếu cần mua để nếu lỗ chỉ mất chừng 1% tài khoản.'],
    ['Write your reason and let the desk try to talk you out of it. Below 5/10, wait.', '寫低你嘅理由，畀分析台試下勸退你。低過 5/10 就等。', '寫下理由，讓分析台試著說服你放棄。低於 5/10 就等待。', 'Viết lý do rồi để hệ thống thử can bạn. Dưới 5/10 thì chờ.'],
    ['Review · Portfolio', '檢查 · 投資組合', '檢視 · 投資組合', 'Xem lại · Danh mục'], ["Once you own a few stocks, check you're not secretly making one big bet.", '持有幾隻股票之後，檢查下你係咪暗地裏押咗一注大嘅。', '持有幾檔股票後，檢查自己是不是其實押了一大注。', 'Khi đã giữ vài mã, kiểm tra coi có phải mình đang ngầm đặt một cửa lớn không.'],
    ['Rules worth keeping', '值得遵守嘅規則', '值得遵守的規則', 'Quy tắc nên giữ'], ['Practise first', '先練習', '先練習', 'Tập trước đã'], ['Paper-trade for a few weeks. Predictions keeps score for you.', '先模擬交易幾個星期。「預測」會幫你計分。', '先模擬交易幾週，「預測」會幫你記分。', 'Giao dịch giấy vài tuần trước. Mục Dự đoán sẽ chấm điểm cho bạn.'],
    ['Risk about 1% per trade', '每單風險大約 1%', '每筆風險約 1%', 'Rủi ro chừng 1% mỗi lệnh'], ['Ten losses in a row would cost about 10%, not everything.', '連續蝕十次大約蝕 10%，唔會蝕晒。', '連虧十次大約損失 10%，不會全賠光。', 'Thua mười lần liên tiếp mất chừng 10%, không phải mất hết.'],
    ['Always have a stop', '一定要有止蝕', '一定要設停損', 'Luôn có điểm cắt lỗ'], ["Decide where you're wrong before you buy, and never move it further away.", '買之前決定喺邊度認錯，之後永遠唔好將佢移遠。', '買進前先決定在哪裡認錯，之後絕不把它移遠。', 'Quyết định chỗ mình sai trước khi mua, và đừng bao giờ dời nó xa hơn.'],
    ['Mind earnings', '留意業績', '留意財報', 'Coi chừng mùa báo cáo'], ['A stock can open 10% away the morning after a report, straight past your stop.', '業績後第二朝開市，股價可以跳 10%，直接跳過你嘅止蝕位。', '財報隔天早上股價可能跳空 10%，直接越過你的停損。', 'Sáng hôm sau báo cáo, giá có thể mở cửa lệch 10%, vượt luôn điểm cắt lỗ.'],
    ['No margin, no shorting', '唔好孖展，唔好沽空', '不融資、不放空', 'Không vay ký quỹ, không bán khống'], ["Not until you've been consistent for months.", '未穩定贏幾個月之前都唔好。', '在穩定好幾個月之前都不要。', 'Chưa ổn định vài tháng thì đừng.'],
    ['Most days, do nothing', '大部分日子乜都唔使做', '大多數日子什麼都不做', 'Đa số ngày, không làm gì cả'], ['A boring index fund beats most stock pickers. Pick stocks only when the case is clear.', '悶悶哋嘅指數基金贏大部分揀股嘅人。理由清楚先好揀股。', '無聊的指數基金勝過多數選股者，理由明確時才選股。', 'Quỹ chỉ số nhàm chán hơn phần lớn người chọn cổ phiếu. Chỉ chọn mã khi lý do rõ ràng.'],
    ['Connect live data (free, about 4 minutes)', '連接即時數據（免費，大約 4 分鐘）', '連接即時資料（免費，約 4 分鐘）', 'Kết nối dữ liệu trực tiếp (miễn phí, chừng 4 phút)'],
    ['Finnhub: live prices, earnings, news', 'Finnhub：即時價格、業績、新聞', 'Finnhub：即時價格、財報、新聞', 'Finnhub: giá trực tiếp, lợi nhuận, tin tức'], ['Go to', '去', '前往', 'Vô'],
    [', sign up free and copy the API key from your dashboard.', '，免費註冊，然後喺控制台複製 API 金鑰。', '，免費註冊後從控制台複製 API 金鑰。', ', đăng ký miễn phí rồi chép API key trong bảng điều khiển.'],
    ['Twelve Data: price history for charts', 'Twelve Data：走勢圖用嘅歷史價格', 'Twelve Data：走勢圖用的歷史價格', 'Twelve Data: lịch sử giá cho biểu đồ'], [', sign up free and copy your API key.', '，免費註冊然後複製你嘅 API 金鑰。', '，免費註冊後複製你的 API 金鑰。', ', đăng ký miễn phí rồi chép API key.'],
    ['Paste both in Settings', '兩條都貼去設定', '兩組都貼到設定', 'Dán cả hai vô Cài đặt'], ['Tap the gear at the top right, paste the keys and press Save. They stay in your browser only.', '撳右上角嘅齒輪，貼上金鑰再撳儲存。金鑰只會留喺你嘅瀏覽器。', '點右上角的齒輪，貼上金鑰後按儲存。金鑰只會存在你的瀏覽器。', 'Chạm bánh răng góc trên bên phải, dán key rồi bấm Lưu. Key chỉ nằm trong trình duyệt của bạn.'],
    ['Be patient the first time', '第一次要有耐性', '第一次請耐心等候', 'Lần đầu kiên nhẫn chút'], ["The free plan allows 8 history downloads a minute, so the first load of your list can take a minute or two. After that it's saved for the day.", '免費計劃每分鐘只可以下載 8 次歷史數據，所以第一次載入名單可能要一兩分鐘。之後當日都會儲存。', '免費方案每分鐘只能下載 8 次歷史資料，第一次載入清單可能要一兩分鐘，之後當天都會保存。', 'Gói miễn phí cho tải 8 lần lịch sử mỗi phút, nên lần đầu tải danh sách có thể mất một hai phút. Sau đó được lưu cả ngày.'],
    ["Words you'll see", '你會見到嘅詞彙', '你會看到的詞彙', 'Từ ngữ bạn sẽ gặp'], ['Stock / ticker', '股票 / 代號', '股票 / 代號', 'Cổ phiếu / mã'], ['A small piece of a company. The ticker is its short code, like AAPL for Apple.', '公司嘅一小部分。代號係佢嘅簡稱，例如 Apple 係 AAPL。', '公司的一小部分。代號是它的簡碼，例如 Apple 是 AAPL。', 'Một phần nhỏ của công ty. Mã là tên viết tắt, như AAPL là Apple.'],
    ['S&P 500 (SPY)', '標普 500 (SPY)', '標普 500 (SPY)', 'S&P 500 (SPY)'], ['The 500 biggest US companies. SPY is a fund that tracks it, the yardstick every stock is compared with.', '美國最大嘅 500 間公司。SPY 係追蹤佢嘅基金，係每隻股票嘅比較標準。', '美國最大的 500 家公司。SPY 是追蹤它的基金，是每檔股票的比較基準。', '500 công ty lớn nhất nước Mỹ. SPY là quỹ theo dõi nó, thước đo để so mọi cổ phiếu.'],
    ['Stop-loss', '止蝕', '停損', 'Cắt lỗ'], ['A price where you sell to cap your loss. Set it before you buy.', '一個賣出嚟限制損失嘅價位。買之前設定好。', '用來限制損失的賣出價位，買進前先設好。', 'Mức giá bán để chặn lỗ. Đặt trước khi mua.'], ['Take-profit', '止賺', '停利', 'Chốt lời'], ['A price where you sell some shares to lock in a gain.', '一個賣出部分股票鎖定利潤嘅價位。', '賣出部分股票鎖住獲利的價位。', 'Mức giá bán bớt để chốt lãi.'],
    ['50 / 200-day average', '50 / 200 日平均線', '50 / 200 日均線', 'Đường TB 50 / 200 ngày'], ['The average price over that many trading days. Above a rising average means an uptrend.', '嗰幾多個交易日嘅平均價。喺上升緊嘅平均線之上即係上升趨勢。', '該期間交易日的平均價格。在上升均線之上代表上升趨勢。', 'Giá trung bình trong chừng đó ngày giao dịch. Nằm trên đường trung bình đang lên là xu hướng tăng.'],
    ['TSX and TSX 60 (XIU)', 'TSX 同多倫多 60 指數 (XIU)', 'TSX 與多倫多 60 指數 (XIU)', 'TSX và TSX 60 (XIU)'],
    ["The Toronto Stock Exchange. Canadian stocks end in .TO (.V for TSX Venture). They are compared with XIU, a fund tracking Canada's 60 biggest companies, instead of the S&P 500. Prices are in Canadian dollars and delayed about 20 minutes.", '多倫多證券交易所。加拿大股票代號以 .TO 結尾（TSX 創業板係 .V）。佢哋會同追蹤加拿大最大 60 間公司嘅基金 XIU 比較，而唔係標普 500。價格以加元計，延遲大約 20 分鐘。', '多倫多證券交易所。加拿大股票代號以 .TO 結尾（TSX 創業板為 .V）。它們與追蹤加拿大前 60 大公司的基金 XIU 比較，而非標普 500。價格以加幣計，延遲約 20 分鐘。', 'Sàn chứng khoán Toronto. Mã Canada có đuôi .TO (.V cho TSX Venture). Mấy mã này được so với XIU, quỹ theo dõi 60 công ty lớn nhất Canada, thay vì S&P 500. Giá tính bằng đô Canada và trễ chừng 20 phút.'],
    ['Relative strength', '相對強弱', '相對強弱', 'Sức mạnh tương đối'], ['Is the stock doing better than the S&P 500? If not, the index might be the better buy.', '隻股票係咪做得好過標普 500？如果唔係，買指數可能更好。', '這檔股票表現是否優於標普 500？如果不是，買指數可能更好。', 'Mã này có làm tốt hơn S&P 500 không? Nếu không, mua chỉ số có khi tốt hơn.'],
    ['The quarterly results report. Stocks often jump or drop sharply the day after.', '每季業績報告。公佈後第二日股價經常大升或者大跌。', '每季財報。公布隔天股價常大漲或大跌。', 'Báo cáo kết quả hằng quý. Hôm sau giá hay nhảy mạnh hoặc rớt mạnh.'], ['Gap', '裂口', '跳空', 'Khoảng trống giá'],
    ["When a stock opens far from yesterday's close, often after news overnight. Stops can't stop a gap.", '開市價同昨日收市價相差好遠，通常係隔夜有新聞。止蝕擋唔住裂口。', '開盤價與昨日收盤價差很多，通常是隔夜有消息。停損擋不住跳空。', 'Khi giá mở cửa cách xa giá đóng cửa hôm qua, thường do tin qua đêm. Cắt lỗ không chặn được khoảng trống.'],
    ['Momentum from 0 to 100. Above 70 has run up fast. Below 30 has dropped fast.', '由 0 至 100 嘅動力指標。高過 70 即係升得太快，低過 30 即係跌得太快。', '0 到 100 的動能指標。高於 70 代表漲太快，低於 30 代表跌太快。', 'Đà tăng từ 0 tới 100. Trên 70 là lên nhanh quá. Dưới 30 là rớt nhanh quá.'],
    ['How much the stock usually moves in a day. Stops sit outside that normal wiggle.', '隻股票平時一日郁幾多。止蝕位要擺喺正常波動之外。', '股票平常一天的波動幅度。停損要設在正常波動之外。', 'Mã này thường dao động bao nhiêu một ngày. Điểm cắt lỗ nằm ngoài mức dao động bình thường đó.'],
    ['How much it moves with the market. A beta of 1.5 tends to move 1.5% when the market moves 1%.', '同大市一齊郁嘅程度。Beta 1.5 即係大市郁 1%，佢通常郁 1.5%。', '與大盤連動的程度。Beta 1.5 代表大盤漲跌 1% 時它通常漲跌 1.5%。', 'Mức chạy theo thị trường. Beta 1,5 nghĩa là thị trường đi 1% thì nó thường đi 1,5%.'],
    ['The amount you risk. A 2R target would make twice what the stop would lose.', '你承受嘅風險金額。2R 目標即係賺嘅係止蝕會蝕嘅兩倍。', '你承擔的風險金額。2R 目標代表獲利是停損虧損的兩倍。', 'Số tiền bạn chịu rủi ro. Mục tiêu 2R là lời gấp đôi số lỗ nếu chạm cắt lỗ.'],
    ['Support / resistance', '支持位 / 阻力位', '支撐 / 壓力', 'Hỗ trợ / kháng cự'], ['Prices where the stock recently bounced up (support) or was pushed back (resistance).', '股價最近反彈（支持位）或者被壓返落嚟（阻力位）嘅價位。', '股價近期反彈（支撐）或被壓回（壓力）的價位。', 'Mức giá mà gần đây cổ phiếu bật lên (hỗ trợ) hoặc bị đẩy xuống (kháng cự).'],
    ['52-week range', '52 週範圍', '52 週區間', 'Biên độ 52 tuần'], ['The lowest and highest price over the last year.', '過去一年嘅最低同最高價。', '過去一年的最低與最高價。', 'Giá thấp nhất và cao nhất trong năm qua.'],
    ["The whole company's value: share price × number of shares.", '成間公司嘅價值：股價 × 股數。', '整家公司的價值：股價 × 股數。', 'Giá trị cả công ty: giá cổ phiếu × số cổ phiếu.'], ['Short selling', '沽空', '放空', 'Bán khống'],
    ['Borrowing shares to sell, hoping to buy back cheaper. Losses have no ceiling.', '借股票嚟賣，希望之後平啲買返。蝕錢冇上限。', '借股票來賣，希望之後低價買回。虧損沒有上限。', 'Mượn cổ phiếu để bán, mong mua lại rẻ hơn. Lỗ không có giới hạn.'],
    ['Stock Desk is a decision aid, not financial advice.', 'Stock Desk 係決策輔助工具，唔係投資建議。', 'Stock Desk 是決策輔助工具，不是投資建議。', 'Stock Desk là công cụ hỗ trợ quyết định, không phải lời khuyên tài chính.'],

    // ---- resources
    ['Trusted sites for news, charts, company filings, calendars and learning, for both US and Canadian markets. They open in a new tab. Stock Desk isn\'t affiliated with any of them.', '可靠嘅新聞、走勢圖、公司文件、日程同學習網站，涵蓋美國同加拿大市場。會開新分頁。Stock Desk 同佢哋冇任何關係。', '可靠的新聞、走勢圖、公司文件、行事曆與學習網站，涵蓋美國與加拿大市場，會開新分頁。Stock Desk 與它們沒有任何關係。', 'Trang uy tín về tin tức, biểu đồ, hồ sơ công ty, lịch và học tập, cho cả thị trường Mỹ và Canada. Mở trong tab mới. Stock Desk không liên kết với trang nào.'],
    ['Filter, e.g. earnings, Canada, filings', '篩選，例如 earnings、Canada、filings', '篩選，例如 earnings、Canada、filings', 'Lọc, ví dụ earnings, Canada, filings'], ['Filter resources', '篩選資源', '篩選資源', 'Lọc tài nguyên'], ['Nothing matches. Try another word.', '冇符合嘅結果，試下第二個字。', '沒有符合的結果，換個關鍵字試試。', 'Không có kết quả. Thử chữ khác nha.'],
    ['Market news', '市場新聞', '市場新聞', 'Tin thị trường'], ['Canadian markets', '加拿大市場', '加拿大市場', 'Thị trường Canada'], ['Charts and screeners', '走勢圖同選股工具', '走勢圖與選股工具', 'Biểu đồ và bộ lọc'], ['Company filings and insiders', '公司文件同內部人士', '公司文件與內部人', 'Hồ sơ công ty và người nội bộ'],
    ['Earnings and calendars', '業績同日程', '財報與行事曆', 'Lợi nhuận và lịch'], ['Economy', '經濟', '經濟', 'Kinh tế'], ['Mood and fear', '情緒同恐慌', '情緒與恐慌', 'Tâm lý và sợ hãi'], ['Research and analysis', '研究同分析', '研究與分析', 'Nghiên cứu và phân tích'], ['Data behind this site', '本網站嘅數據來源', '本網站的資料來源', 'Dữ liệu của trang này'],
    ['Fast, neutral wire news', '快速、中立嘅通訊社新聞', '快速、中立的通訊社新聞', 'Tin thông tấn nhanh, trung lập'], ['Live US market coverage', '美股即時報道', '美股即時報導', 'Tin thị trường Mỹ trực tiếp'], ['Global markets (some paywall)', '環球市場（部分要付費）', '全球市場（部分需付費）', 'Thị trường toàn cầu (một số phải trả phí)'],
    ['Quotes, news and free charts', '報價、新聞同免費走勢圖', '報價、新聞與免費走勢圖', 'Giá, tin tức và biểu đồ miễn phí'], ['US market news and columns', '美股新聞同專欄', '美股新聞與專欄', 'Tin và bình luận thị trường Mỹ'], ['Global view (paywall)', '環球視野（要付費）', '全球觀點（需付費）', 'Góc nhìn toàn cầu (trả phí)'],
    ['Business and markets (paywall)', '商業同市場（要付費）', '商業與市場（需付費）', 'Kinh doanh và thị trường (trả phí)'], ['Plain-language business news', '淺白嘅商業新聞', '淺顯易懂的商業新聞', 'Tin kinh doanh dễ hiểu'],
    ['The Toronto Stock Exchange’s own quotes and company pages', '多倫多證券交易所自己嘅報價同公司頁面', '多倫多證券交易所官方報價與公司頁面', 'Trang giá và công ty của chính sàn Toronto'], ['Canada’s main business paper', '加拿大主要商業報章', '加拿大主要商業報', 'Báo kinh doanh chính của Canada'],
    ['Canadian business TV and news', '加拿大商業電視同新聞', '加拿大商業電視與新聞', 'Truyền hình và tin kinh doanh Canada'], ['Canadian markets and investing', '加拿大市場同投資', '加拿大市場與投資', 'Thị trường và đầu tư Canada'], ['Official filings of Canadian public companies', '加拿大上市公司官方文件', '加拿大上市公司官方文件', 'Hồ sơ chính thức của công ty đại chúng Canada'],
    ['Interest rates and announcements', '利率同公告', '利率與公告', 'Lãi suất và thông báo'], ['Jobs, inflation and GDP for Canada', '加拿大就業、通脹同 GDP', '加拿大就業、通膨與 GDP', 'Việc làm, lạm phát và GDP Canada'], ['Free investor education from Ontario’s regulator', '安大略省監管機構嘅免費投資者教育', '安大略省監管機構的免費投資人教育', 'Giáo dục nhà đầu tư miễn phí từ cơ quan quản lý Ontario'],
    ['Interactive charts for any market', '任何市場嘅互動走勢圖', '任何市場的互動走勢圖', 'Biểu đồ tương tác cho mọi thị trường'], ['Filter US stocks by anything', '用任何條件篩選美股', '以任何條件篩選美股', 'Lọc cổ phiếu Mỹ theo mọi tiêu chí'], ['Simple quotes and comparisons', '簡單報價同比較', '簡單報價與比較', 'Giá đơn giản và so sánh'],
    ['Classic technical charts', '經典技術走勢圖', '經典技術線圖', 'Biểu đồ kỹ thuật cổ điển'], ['Professional-style dashboards (free tier)', '專業風格儀表板（有免費版）', '專業風格儀表板（有免費版）', 'Bảng điều khiển kiểu chuyên nghiệp (có bản miễn phí)'], ['Long-term charts of company financials', '公司財務嘅長期走勢圖', '公司財務的長期圖表', 'Biểu đồ dài hạn về tài chính công ty'],
    ['Every US annual report (10-K), quarterly (10-Q) and news filing (8-K)', '所有美國年報 (10-K)、季報 (10-Q) 同重大事項 (8-K)', '所有美國年報 (10-K)、季報 (10-Q) 與重大訊息 (8-K)', 'Mọi báo cáo năm (10-K), quý (10-Q) và tin (8-K) của Mỹ'], ['Latest Form 4 insider trades', '最新 Form 4 內部人士買賣', '最新 Form 4 內部人交易', 'Giao dịch nội bộ Form 4 mới nhất'],
    ['Canadian annual reports and news releases', '加拿大年報同新聞稿', '加拿大年報與新聞稿', 'Báo cáo năm và thông cáo Canada'], ['Investor relations pages', '投資者關係網頁', '投資人關係網頁', 'Trang quan hệ nhà đầu tư'], ['Search “COMPANY investor relations” for earnings slides and calls', '搜尋「公司名 investor relations」搵業績簡報同電話會議', '搜尋「公司名 investor relations」找財報簡報與法說會', 'Tìm “TÊN CÔNG TY investor relations” để có slide và cuộc gọi báo cáo'],
    ['Who reports this week', '今個星期邊間公佈業績', '本週誰公布財報', 'Tuần này ai báo cáo'], ['Dates and expected earnings per share', '日期同預期每股盈利', '日期與預期每股盈餘', 'Ngày và lợi nhuận mỗi CP dự kiến'], ['Jobs, inflation and central-bank days', '就業、通脹同央行日子', '就業、通膨與央行會議日', 'Việc làm, lạm phát và ngày ngân hàng trung ương'],
    ['US interest-rate decisions', '美國利率決定', '美國利率決策', 'Quyết định lãi suất Mỹ'], ['Canadian rate-decision dates', '加拿大利率決定日期', '加拿大利率決策日期', 'Ngày quyết định lãi suất Canada'], ['Free charts of almost every economic number', '幾乎所有經濟數據嘅免費圖表', '幾乎所有經濟數據的免費圖表', 'Biểu đồ miễn phí cho gần như mọi số liệu kinh tế'],
    ['Official US inflation data', '美國官方通脹數據', '美國官方通膨數據', 'Số liệu lạm phát chính thức của Mỹ'], ['Monthly employment numbers', '每月就業數據', '每月就業數據', 'Số liệu việc làm hằng tháng'], ['Official interest-rate data', '官方利率數據', '官方利率數據', 'Số liệu lãi suất chính thức'], ['One-number market mood', '一個數字睇市場情緒', '一個數字看市場情緒', 'Tâm lý thị trường trong một con số'],
    ['What individual investors expect', '散戶投資者嘅預期', '散戶投資人的預期', 'Nhà đầu tư cá nhân kỳ vọng gì'], ['The market’s “fear gauge”', '市場「恐慌指數」', '市場「恐慌指數」', '“Thước đo sợ hãi” của thị trường'], ['Fund and stock ratings', '基金同股票評級', '基金與股票評等', 'Xếp hạng quỹ và cổ phiếu'],
    ['Investor articles and earnings call transcripts (some paywall)', '投資文章同業績電話會議紀錄（部分要付費）', '投資文章與法說會逐字稿（部分需付費）', 'Bài viết đầu tư và biên bản họp báo cáo (một số trả phí)'], ['Visual company reports', '圖像化公司報告', '圖像化公司報告', 'Báo cáo công ty trực quan'], ['Earnings estimates and ranks', '盈利預測同排名', '獲利預估與排名', 'Dự báo lợi nhuận và xếp hạng'],
    ['Plain-English definitions of every term', '每個術語嘅淺白解釋（英文）', '每個術語的淺顯解釋（英文）', 'Giải nghĩa dễ hiểu mọi thuật ngữ (tiếng Anh)'], ['The SEC’s free investor education', '美國證監會嘅免費投資者教育', '美國證管會的免費投資人教育', 'Giáo dục nhà đầu tư miễn phí của SEC'], ['Free video lessons', '免費影片課程', '免費影片課程', 'Bài học video miễn phí'],
    ['Long-term, low-cost investing', '長線、低成本投資', '長期、低成本投資', 'Đầu tư dài hạn, chi phí thấp'], ['Canadian investing basics', '加拿大投資基礎', '加拿大投資基礎', 'Kiến thức đầu tư cơ bản ở Canada'], ['Live US prices, news and company data', '美股即時價格、新聞同公司數據', '美股即時價格、新聞與公司資料', 'Giá Mỹ trực tiếp, tin tức và dữ liệu công ty'],
    ['Price history', '歷史價格', '歷史價格', 'Lịch sử giá'], ['Company summaries', '公司簡介', '公司簡介', 'Tóm tắt công ty'], ['Another free market-data API', '另一個免費市場數據 API', '另一個免費市場資料 API', 'Một API dữ liệu thị trường miễn phí khác'],
    ['Investing.com economic calendar', 'Investing.com 經濟日程', 'Investing.com 經濟行事曆', 'Lịch kinh tế Investing.com'], ['Fed meeting calendar', '聯儲局會議日程', '聯準會會議行事曆', 'Lịch họp Fed'], ['Bank of Canada schedule', '加拿大央行日程', '加拿大央行行事曆', 'Lịch Ngân hàng Canada'],
    ['US inflation (CPI)', '美國通脹 (CPI)', '美國通膨 (CPI)', 'Lạm phát Mỹ (CPI)'], ['US jobs report', '美國就業報告', '美國就業報告', 'Báo cáo việc làm Mỹ'], ['US Treasury yields', '美國國債孳息', '美國公債殖利率', 'Lợi suất trái phiếu Mỹ'], ['Bank of Canada rates', '加拿大央行利率', '加拿大央行利率', 'Lãi suất Ngân hàng Canada'],
    ['Statistics Canada', '加拿大統計局', '加拿大統計局', 'Thống kê Canada'], ['Nasdaq earnings calendar', '納斯達克業績日程', '那斯達克財報行事曆', 'Lịch báo cáo Nasdaq'], ['SEC EDGAR search', 'SEC EDGAR 搜尋', 'SEC EDGAR 搜尋', 'Tìm trên SEC EDGAR'], ['SEC insider filings', 'SEC 內部人士文件', 'SEC 內部人申報', 'Hồ sơ nội bộ SEC'],
    ['Finviz screener', 'Finviz 選股器', 'Finviz 選股器', 'Bộ lọc Finviz'], ['Khan Academy: finance', '可汗學院：金融', '可汗學院：金融', 'Khan Academy: tài chính'], ['VIX (Cboe)', 'VIX (Cboe)', 'VIX (Cboe)', 'VIX (Cboe)'], ['AAII sentiment survey', 'AAII 情緒調查', 'AAII 情緒調查', 'Khảo sát tâm lý AAII'],

    // ---- settings
    ['Language', '語言', '語言', 'Ngôn ngữ'], ['Market data keys', '市場數據金鑰', '市場資料金鑰', 'Mã dữ liệu thị trường'], ['Both are free. Keys stay in this browser and are sent only to their own service.', '兩個都免費。金鑰只會留喺呢個瀏覽器，只會傳去佢哋自己嘅服務。', '兩者皆免費。金鑰只存在這個瀏覽器，只會傳送到各自的服務。', 'Cả hai đều miễn phí. Key nằm trong trình duyệt này và chỉ gửi tới dịch vụ của nó.'],
    ['How to get them', '點樣攞', '如何取得', 'Cách lấy'], ['Finnhub API key', 'Finnhub API 金鑰', 'Finnhub API 金鑰', 'Finnhub API key'], ['Twelve Data API key', 'Twelve Data API 金鑰', 'Twelve Data API 金鑰', 'Twelve Data API key'], ['Save and go live', '儲存並開始即時數據', '儲存並啟用即時資料', 'Lưu và chạy trực tiếp'],
    ['Use sample data', '用示範數據', '使用範例資料', 'Dùng dữ liệu mẫu'], ['Check connections', '檢查連線', '檢查連線', 'Kiểm tra kết nối'], ['Clear saved price history', '清除已儲存嘅歷史價格', '清除已儲存的歷史價格', 'Xóa lịch sử giá đã lưu'], ['Switch site', '切換網站', '切換網站', 'Đổi trang'],
    ['Your crypto desk: live coin prices, predictions and the six trading checks.', '你嘅加密貨幣分析台：即時幣價、預測同六項交易檢查。', '你的加密貨幣分析台：即時幣價、預測與六項交易檢查。', 'Bàn crypto của bạn: giá coin trực tiếp, dự đoán và sáu bước kiểm tra.'], ['Switch to Crypto Desk →', '切換去 Crypto Desk →', '切換到 Crypto Desk →', 'Qua Crypto Desk →'],
    ['TSX data (Canadian stocks)', 'TSX 數據（加拿大股票）', 'TSX 資料（加拿大股票）', 'Dữ liệu TSX (cổ phiếu Canada)'], ['Where TSX data comes from', 'TSX 數據來源', 'TSX 資料來源', 'Dữ liệu TSX lấy từ đâu'],
    ['Auto: use the first source below that works (recommended)', '自動：用下面第一個用得到嘅來源（建議）', '自動：使用下方第一個可用的來源（建議）', 'Tự động: dùng nguồn đầu tiên bên dưới chạy được (nên chọn)'], ['GitHub Action feed (no key)', 'GitHub Action 數據（唔使金鑰）', 'GitHub Action 資料（不需金鑰）', 'Nguồn GitHub Action (không cần key)'],
    ['Financial Modeling Prep (free key)', 'Financial Modeling Prep（免費金鑰）', 'Financial Modeling Prep（免費金鑰）', 'Financial Modeling Prep (key miễn phí)'], ['EODHD (free key, 20 lookups a day)', 'EODHD（免費金鑰，每日 20 次）', 'EODHD（免費金鑰，每天 20 次）', 'EODHD (key miễn phí, 20 lần mỗi ngày)'],
    ['Alpha Vantage (free key, 25 lookups a day, 100 days of history)', 'Alpha Vantage（免費金鑰，每日 25 次，100 日歷史）', 'Alpha Vantage（免費金鑰，每天 25 次，100 天歷史）', 'Alpha Vantage (key miễn phí, 25 lần mỗi ngày, 100 ngày lịch sử)'], ['Twelve Data (your key above; Toronto needs a paid plan)', 'Twelve Data（用上面嘅金鑰；多倫多要付費計劃）', 'Twelve Data（使用上方金鑰；多倫多需付費方案）', 'Twelve Data (key ở trên; Toronto cần gói trả phí)'],
    ['Financial Modeling Prep key', 'Financial Modeling Prep 金鑰', 'Financial Modeling Prep 金鑰', 'Key Financial Modeling Prep'], ['EODHD key', 'EODHD 金鑰', 'EODHD 金鑰', 'Key EODHD'], ['Alpha Vantage key', 'Alpha Vantage 金鑰', 'Alpha Vantage 金鑰', 'Key Alpha Vantage'], ['get one free', '免費申請', '免費申請', 'lấy miễn phí'],
    ['Free plans change often and not every one includes Toronto. Press', '免費計劃成日變，唔係個個都包多倫多。撳', '免費方案常變動，不一定包含多倫多。請按', 'Gói miễn phí hay thay đổi và không phải gói nào cũng có Toronto. Bấm'],
    [': it looks up RY (Royal Bank) with each source and shows which ones work for you.', '：佢會用每個來源查 RY（皇家銀行），話你知邊個用得。', '：它會用每個來源查詢 RY（加拿大皇家銀行），顯示哪些可用。', ': nó tra RY (Royal Bank) bằng từng nguồn và cho biết nguồn nào chạy được.'], ['Test TSX sources', '測試 TSX 來源', '測試 TSX 來源', 'Thử nguồn TSX'],
    ['GitHub repo (owner/name)', 'GitHub 儲存庫（擁有者/名稱）', 'GitHub 儲存庫（擁有者/名稱）', 'GitHub repo (chủ/tên)'], ['GitHub token, optional: lets “Add” track new TSX stocks in one tap', 'GitHub 權杖（可選）：令「加入」一撳就追蹤新 TSX 股票', 'GitHub 權杖（選填）：讓「新增」一鍵追蹤新的 TSX 股票', 'GitHub token (tùy chọn): cho nút “Thêm” theo dõi mã TSX mới bằng một chạm'],
    ['How to make the token (2 minutes)', '點樣整權杖（2 分鐘）', '如何建立權杖（2 分鐘）', 'Cách tạo token (2 phút)'], ['Save TSX settings', '儲存 TSX 設定', '儲存 TSX 設定', 'Lưu cài đặt TSX'], ['Watchlist', '觀察名單', '觀察清單', 'Danh sách theo dõi'], ['Tickers, separated by commas', '代號，用逗號分隔', '代號，以逗號分隔', 'Các mã, cách nhau bằng dấu phẩy'], ['Save watchlist', '儲存觀察名單', '儲存觀察清單', 'Lưu danh sách'],
    ['On the free plan, keep it to about 15 US stocks so history loads quickly. TSX tickers end in .TO (Venture: .V), e.g. RY.TO.', '免費計劃最好維持大約 15 隻美股，咁歷史數據載入得快啲。TSX 代號以 .TO 結尾（創業板：.V），例如 RY.TO。', '免費方案建議維持約 15 檔美股，歷史資料才會載入得快。TSX 代號以 .TO 結尾（創業板：.V），例如 RY.TO。', 'Với gói miễn phí, giữ chừng 15 mã Mỹ để tải lịch sử nhanh. Mã TSX có đuôi .TO (Venture: .V), ví dụ RY.TO.'],
    ['TSX prices, company details and news come free from a GitHub Action in your repo. It refreshes about every 20 minutes during market hours, so TSX prices are delayed. No key is needed to view them.', 'TSX 價格、公司資料同新聞由你儲存庫入面嘅 GitHub Action 免費提供。開市時間大約每 20 分鐘更新，所以 TSX 價格有延遲。睇唔使金鑰。', 'TSX 價格、公司資料與新聞由你儲存庫中的 GitHub Action 免費提供。開盤時間約每 20 分鐘更新，因此 TSX 價格有延遲。查看不需金鑰。', 'Giá TSX, thông tin công ty và tin tức lấy miễn phí từ GitHub Action trong repo của bạn. Cập nhật chừng 20 phút một lần trong giờ giao dịch nên giá TSX bị trễ. Coi thì không cần key.'],
    ['Open GitHub', '打開 GitHub', '開啟 GitHub', 'Mở GitHub'], ['Limit it', '限制範圍', '限制範圍', 'Giới hạn nó'], ['One permission', '一個權限', '一個權限', 'Một quyền'], ['Paste it here', '貼喺度', '貼在這裡', 'Dán vô đây'],
    ['It stays in this browser and is sent only to GitHub. It can only edit this one repo.', '佢只會留喺呢個瀏覽器，只會傳去 GitHub，亦只可以改呢一個儲存庫。', '它只存在這個瀏覽器、只傳送到 GitHub，也只能修改這一個儲存庫。', 'Nó nằm trong trình duyệt này, chỉ gửi tới GitHub và chỉ sửa được đúng repo này.'],
    ['Saved. Going live…', '已儲存，開始即時數據…', '已儲存，啟用即時資料…', 'Đã lưu. Đang chạy trực tiếp…'], ['Added to your watchlist', '已加入觀察名單', '已加入觀察清單', 'Đã thêm vô danh sách'], ['Removed from your watchlist', '已從觀察名單移除', '已從觀察清單移除', 'Đã xóa khỏi danh sách'],
    ['Copied ✓', '已複製 ✓', '已複製 ✓', 'Đã chép ✓'], ['Copied', '已複製', '已複製', 'Đã chép'], ['Intraday prices unavailable', '暫時冇即日價格', '目前無法取得盤中價格', 'Chưa có giá trong ngày'],
    ['Testing with RY.TO…', '用 RY.TO 測試緊…', '正在用 RY.TO 測試…', 'Đang thử với RY.TO…'], ['Testing…', '測試緊…', '測試中…', 'Đang thử…'], ['Pick one that shows ✓ above, or leave it on Auto.', '揀一個上面顯示 ✓ 嘅，或者保持自動。', '選一個上方顯示 ✓ 的來源，或維持自動。', 'Chọn nguồn có dấu ✓ ở trên, hoặc để Tự động.'], ['Checking…', '檢查緊…', '檢查中…', 'Đang kiểm tra…'],
  ];

  const P = [
    // ---- generic
    [/^(\d+) min ago$/, '$1 分鐘前', '$1 分鐘前', '$1 phút trước'], [/^(\d+) h ago$/, '$1 小時前', '$1 小時前', '$1 giờ trước'], [/^just now$/, '啱啱', '剛剛', 'vừa xong'],
    [/^(.+) · (\d+) min ago$/, '$1 · $2 分鐘前', '$1 · $2 分鐘前', '$1 · $2 phút trước'], [/^(.+) · (\d+) h ago$/, '$1 · $2 小時前', '$1 · $2 小時前', '$1 · $2 giờ trước'],
    [/^past (1M|3M|6M|1Y|2Y)$/, '過去 $1', '過去 $1', '$1 qua'], [/^(.+) · (\$[\d,.]+) now$/, '$1 · 而家 $2', '$1 · 現價 $2', '$1 · hiện $2'],
    [/^About (.+)$/, '關於 $1', '關於 $1', 'Về $1'], [/^Research (.+) on other sites$/, '喺其他網站研究 $1', '在其他網站研究 $1', 'Tìm hiểu $1 trên trang khác'],
    [/^(.+) · Technology$/, '$1 · 科技', '$1 · 科技', '$1 · Công nghệ'],
    // ---- live badges
    [/^Live · last trade (\d+)s ago$/, '即時 · 最後成交 $1 秒前', '即時 · 最後成交 $1 秒前', 'Trực tiếp · khớp cuối $1 giây trước'],
    [/^TSX · (.+) · updated (.+)$/, 'TSX · {1} · 更新於 {2}', 'TSX · {1} · 更新於 {2}', 'TSX · {1} · cập nhật {2}'],
    [/^(\d+) stories · past 14 days$/, '$1 篇報道 · 過去 14 日', '$1 則報導 · 近 14 天', '$1 bài · 14 ngày qua'], [/^\((\d+) stories\)$/, '（$1 篇報道）', '（$1 則報導）', '($1 bài)'],
    [/^· in (\d+) trading days?$/, '· $1 個交易日後', '· $1 個交易日後', '· còn $1 ngày giao dịch'],
    [/^Earnings fall inside a (\d+)-day hold\. Many careful traders wait until after the report\.$/, '業績喺 $1 日持有期之內公佈。好多謹慎嘅交易者會等業績之後先入市。', '財報落在 $1 天的持有期內。許多謹慎的交易者會等財報公布後再進場。', 'Báo cáo rơi vào thời gian giữ $1 ngày. Nhiều người cẩn thận chờ sau báo cáo mới vô.'],
    [/^vs (S&P|TSX 60) (.+)$/, '對比 {1} $2', '對比 {1} $2', 'so với {1} $2'], [/^S&P$/, '標普', '標普', 'S&P'], [/^TSX 60$/, '多倫多 60', '多倫多 60', 'TSX 60'],
    [/^(\d[\d,]*) sh$/, '$1 股', '$1 股', '$1 CP'],
    // ---- read (desk) summary and thesis
    [/^It's wrong below (.+)\.$/, '跌穿 $1 就證明睇錯。', '跌破 $1 就代表看錯。', 'Rớt dưới $1 là sai.'],
    [/^Keep the position under (.+) of your account so a bad gap costs at most 1%\.$/, '持倉唔好超過戶口嘅 $1，咁就算裂口都最多蝕 1%。', '部位不要超過帳戶的 $1，即使跳空也最多虧 1%。', 'Giữ vị thế dưới $1 tài khoản để lỡ có khoảng trống giá cũng chỉ mất tối đa 1%.'],
    [/^(.+) is in an uptrend and outperforming (SPY|the TSX 60); hold while above (.+)\.$/, '$1 處於上升趨勢，跑贏{2}；企穩 $3 以上就繼續持有。', '$1 處於上升趨勢且勝過{2}；只要守在 $3 以上就續抱。', '$1 đang trong xu hướng tăng và hơn {2}; giữ khi còn trên $3.'],
    [/^(.+) is trending down and lagging (SPY|the TSX 60)\.$/, '$1 趨勢向下，仲跑輸{2}。', '$1 趨勢向下，且落後{2}。', '$1 đang đi xuống và thua {2}.'],
    [/^(.+) offers no edge over simply owning (SPY|the TSX 60) right now\.$/, '而家買 $1 冇比直接買{2}更有優勢。', '目前買 $1 並沒有比直接持有{2}更有優勢。', 'Hiện giờ $1 không có lợi thế gì hơn so với mua luôn {2}.'],
    // read steps (sentence by sentence)
    [/^Price (\$[\d,.]+) is (above|below) the 50-day \((\$[\d,.]+)\) and (above|below) the 200-day \((\$[\d,.]+)\)\.$/, '股價 $1 {2} 50 日線（$3），並{4} 200 日線（$5）。', '股價 $1 {2} 50 日均線（$3），也{4} 200 日均線（$5）。', 'Giá $1 nằm {2} đường 50 ngày ($3) và {4} đường 200 ngày ($5).'],
    [/^They agree: uptrend\.$/, '兩者一致：上升趨勢。', '兩者一致：上升趨勢。', 'Hai cái khớp nhau: xu hướng tăng.'], [/^They agree: downtrend\.$/, '兩者一致：下跌趨勢。', '兩者一致：下跌趨勢。', 'Hai cái khớp nhau: xu hướng giảm.'], [/^They disagree: no clean trend\.$/, '兩者唔一致：冇清晰趨勢。', '兩者不一致：沒有明確趨勢。', 'Hai cái không khớp: chưa có xu hướng rõ.'],
    [/^The 50-day is above the 200-day\.$/, '50 日線喺 200 日線之上。', '50 日均線在 200 日均線之上。', 'Đường 50 ngày nằm trên đường 200 ngày.'], [/^The 50-day is below the 200-day\.$/, '50 日線喺 200 日線之下。', '50 日均線在 200 日均線之下。', 'Đường 50 ngày nằm dưới đường 200 ngày.'],
    [/^1 month: (.+) vs (.+) \((beating|lagging)\)\.$/, '1 個月：$1 對 $2（{3}）。', '1 個月：$1 對 $2（{3}）。', '1 tháng: $1 so với $2 ({3}).'], [/^3 months: (.+) vs (.+) \((beating|lagging)\)\.$/, '3 個月：$1 對 $2（{3}）。', '3 個月：$1 對 $2（{3}）。', '3 tháng: $1 so với $2 ({3}).'],
    [/^It leads on both\.$/, '兩個時段都領先。', '兩個期間都領先。', 'Dẫn trước ở cả hai.'], [/^Mixed leadership\.$/, '有贏有輸。', '互有領先。', 'Lúc hơn lúc thua.'],
    [/^It lags on both — there is no reason to own it instead of the index\.$/, '兩個時段都落後——冇理由揀佢而唔買指數。', '兩個期間都落後——沒有理由放著指數不買而買它。', 'Thua ở cả hai — không có lý do giữ nó thay vì chỉ số.'],
    [/^Last report and guidance: ((?:(?!\. [A-Z]).)+?)\.?$/, '上次業績同指引：{1}', '上次財報與財測：{1}', 'Báo cáo và dự phóng gần nhất: {1}'],
    [/^The next report is (\d+) trading days away — INSIDE your (\d+)-day holding period\.$/, '下次業績喺 $1 個交易日後——喺你 $2 日持有期之內。', '下次財報在 $1 個交易日後——落在你 $2 天的持有期內。', 'Báo cáo tới còn $1 ngày giao dịch — NẰM TRONG thời gian giữ $2 ngày.'],
    [/^The next report is (\d+) trading days away — outside your holding period\.$/, '下次業績喺 $1 個交易日後——喺你持有期之外。', '下次財報在 $1 個交易日後——在你的持有期之外。', 'Báo cáo tới còn $1 ngày giao dịch — ngoài thời gian giữ.'],
    [/^Past earnings-day moves: (.+)\.$/, '過往業績日波幅：$1。', '過去財報日波動：$1。', 'Biến động các ngày báo cáo trước: $1.'], [/^Earnings timing not supplied\.$/, '未有業績日期。', '尚無財報時間。', 'Chưa có ngày báo cáo.'],
    [/^Invalidation at (\$[\d,.]+) \((.+)% below\), the 50-day average\.$/, '止蝕位 $1（低 $2%），即 50 日平均線。', '停損點 $1（低 $2%），也就是 50 日均線。', 'Điểm cắt lỗ $1 (thấp hơn $2%), là đường TB 50 ngày.'],
    [/^Invalidation at (\$[\d,.]+) \((.+)% below\), 1\.5 × ATR below price\.$/, '止蝕位 $1（低 $2%），即股價下面 1.5 倍 ATR。', '停損點 $1（低 $2%），即股價下方 1.5 倍 ATR。', 'Điểm cắt lỗ $1 (thấp hơn $2%), bằng 1,5 × ATR dưới giá.'],
    [/^The stock can gap through it while the market is closed: assume a worst-case loss of (.+)% per share \((.+)\)\.$/, '收市期間股價可能跳過呢個位：假設最壞每股蝕 $1%（{2}）。', '收盤期間股價可能跳空越過：假設最壞每股虧損 $1%（{2}）。', 'Giá có thể nhảy qua mức này khi thị trường đóng cửa: giả sử tệ nhất lỗ $1% mỗi cổ phiếu ({2}).'],
    [/^the largest recent earnings move$/, '最近最大嘅業績波動', '近期最大的財報波動', 'biến động báo cáo lớn nhất gần đây'], [/^stop distance plus half a day's range of slippage$/, '止蝕距離加半日波幅嘅滑價', '停損距離加上半天波動的滑價', 'khoảng cắt lỗ cộng trượt giá nửa ngày'],
    [/^To keep that inside your (.+)% max loss, the position must be no more than (.+)% of the account\.$/, '要將損失控制喺最多 $1%，持倉唔可以超過戶口嘅 $2%。', '要讓損失維持在最多 $1%，部位不能超過帳戶的 $2%。', 'Để giữ lỗ trong mức tối đa $1%, vị thế không được quá $2% tài khoản.'],
    [/^A repeat of the (.+)% earnings move would blow straight through the stop — wait until after the report\.$/, '如果再嚟一次 $1% 嘅業績波動，會直接衝穿止蝕——等業績之後先算。', '若再出現 $1% 的財報波動，會直接衝破停損——等財報後再說。', 'Nếu lặp lại cú biến động $1% khi báo cáo thì sẽ xuyên qua điểm cắt lỗ — chờ sau báo cáo.'],
    [/^(LONG|SHORT|NO-TRADE)\.$/, '{1}。', '{1}。', '{1}.'], [/^LONG$/, '做多', '做多', 'MUA'], [/^SHORT$/, '做空', '做空', 'BÁN KHỐNG'], [/^NO-TRADE$/, '唔交易', '不交易', 'KHÔNG GIAO DỊCH'],
    [/^Trend is up on both averages and relative strength is not lagging\.$/, '兩條平均線都向上，相對強弱冇落後。', '兩條均線都向上，相對強弱沒有落後。', 'Cả hai đường trung bình đều đi lên và sức mạnh không thua.'],
    [/^Downtrend on both averages and it lags the index\.$/, '兩條平均線都向下，仲跑輸指數。', '兩條均線都向下，且落後指數。', 'Cả hai đường trung bình đi xuống và thua chỉ số.'],
    [/^Trend and relative strength do not line up\.$/, '趨勢同相對強弱唔一致。', '趨勢與相對強弱不一致。', 'Xu hướng và sức mạnh không khớp nhau.'],
    [/^It lags (SPY|the TSX 60) and earnings fall inside the holding period — default no-trade\.$/, '佢跑輸{1}，而業績喺持有期之內——預設唔交易。', '它落後{1}，且財報落在持有期內——預設不交易。', 'Nó thua {1} và báo cáo nằm trong thời gian giữ — mặc định không giao dịch.'],
    [/^Enter only after the earnings report\.$/, '業績公佈之後先好入市。', '財報公布後再進場。', 'Chỉ vô sau khi có báo cáo.'],
    // ---- rule-based ideas
    [/^Right (\d+)% of the time before · rose anyway (\d+)%$/, '以前啱 $1% · 本身都升 $2%', '過去正確率 $1% · 本來就漲 $2%', 'Đúng trước đây $1% · vốn tự lên $2%'],
    [/^RSI (\d+): stretched$/, 'RSI $1：超買', 'RSI $1：過熱', 'RSI $1: quá mua'], [/^RSI (\d+): washed out$/, 'RSI $1：超賣', 'RSI $1：超跌', 'RSI $1: quá bán'],
    [/^earnings in (\d+) trading days?$/, '$1 個交易日後公佈業績', '$1 個交易日後公布財報', 'báo cáo sau $1 ngày giao dịch'],
    [/^Updated (.+) · scores move with live prices$/, '$1 更新 · 分數隨即時價格變動', '$1 更新 · 分數隨即時價格變動', 'Cập nhật $1 · điểm thay đổi theo giá trực tiếp'],
    [/^Scoring (.+) · (\d+) of (\d+)(.*)$/, '評分緊 $1 · 第 $2 / $3', '正在評分 $1 · 第 $2 / $3', 'Đang chấm $1 · $2 trên $3'],
    [/^(\d+) waiting for their week\.$/, '$1 個等緊夠一星期。', '$1 筆等待滿一週。', '$1 cái đang chờ đủ tuần.'], [/^(\d+) of (\d+) right$/, '$2 個入面啱 $1 個', '$2 筆中對 $1 筆', 'Đúng $1 trên $2'],
    // ---- forecast
    [/^Learned from ([\d,]+) past forecasts · sample prices, news off · updated (.+)$/, '已從 $1 個過往預測學習 · 示範價格，冇新聞 · $2 更新', '已從 $1 筆過去預測學習 · 範例價格，無新聞 · $2 更新', 'Đã học từ $1 dự đoán cũ · giá mẫu, tắt tin · cập nhật $2'],
    [/^Learned from ([\d,]+) past forecasts · (\d+) days of news remembered · updated (.+)$/, '已從 $1 個過往預測學習 · 記住咗 $2 日新聞 · $3 更新', '已從 $1 筆過去預測學習 · 記住 $2 天新聞 · $3 更新', 'Đã học từ $1 dự đoán cũ · nhớ $2 ngày tin · cập nhật $3'],
    [/^Reading (.+) news…$/, '讀緊 $1 嘅新聞…', '正在讀取 $1 的新聞…', 'Đang đọc tin $1…'],
    [/^(.+) · by (.+)$/, '$1 · 截至 $2', '$1 · 至 $2', '$1 · tới $2'],
    [/^How close it got on (.+): over the last year its forecasts missed by (.+)% on average, against (.+)% for simply guessing the usual move\. It called the direction right (\d+)% of the time; the stock rose in (\d+)% of weeks anyway\.$/,
      '$1 預測有幾準：過去一年平均誤差 $2%，簡單估平時波動嘅誤差係 $3%。方向估啱 $4%；而呢隻股票本身有 $5% 嘅星期都係升。',
      '$1 預測有多準：過去一年平均誤差 $2%，單純猜平常漲跌的誤差是 $3%。方向猜對 $4%；而這檔股票本來就有 $5% 的週數上漲。',
      'Độ chính xác với $1: năm qua dự đoán lệch trung bình $2%, so với $3% nếu chỉ đoán theo mức thường ngày. Đoán đúng hướng $4% số lần; mà mã này vốn tự lên $5% số tuần.'],
    [/^Its misses are (\d+)% smaller than simple guessing\.$/, '佢嘅誤差比簡單估算細 $1%。', '它的誤差比單純猜測小 $1%。', 'Sai số nhỏ hơn cách đoán đơn giản $1%.'],
    [/^It is doing (\d+)% worse than simple guessing, so trust it less\.$/, '佢比簡單估算差 $1%，所以要少啲信佢。', '它比單純猜測差 $1%，所以要少信它一點。', 'Nó đang tệ hơn cách đoán đơn giản $1%, nên bớt tin nó lại.'],
    [/^Last year, all stocks: average miss (.+)%, direction right (\d+)% \(rose anyway (\d+)%\)\.$/, '過去一年，所有股票：平均誤差 $1%，方向啱 $2%（本身都升 $3%）。', '過去一年，所有股票：平均誤差 $1%，方向正確 $2%（本來就漲 $3%）。', 'Năm qua, mọi mã: lệch trung bình $1%, đúng hướng $2% (vốn tự lên $3%).'],
    [/^([−\-+]?[\d.]+)% to \+?([−\-]?[\d.]+)%$/, '$1% 至 $2%', '$1% 到 $2%', '$1% tới $2%'],
    [/^(\d+) forecasts waiting\.$/, '$1 個預測等緊評分。', '$1 筆預測等待評分。', '$1 dự đoán đang chờ chấm.'], [/^(\d+) of (\d+) right direction$/, '$2 個入面方向啱 $1 個', '$2 筆中方向正確 $1 筆', 'Đúng hướng $1 trên $2'],
    [/^Average miss (.+)% · (\d+) landed inside the likely range · (\d+) waiting\.$/, '平均誤差 $1% · $2 個落喺可能範圍內 · $3 個等緊。', '平均誤差 $1% · $2 筆落在可能區間內 · $3 筆等待中。', 'Lệch trung bình $1% · $2 cái nằm trong khoảng dự kiến · $3 đang chờ.'],
    [/^(.+)% · wrong way$/, '$1% · 方向錯', '$1% · 方向錯', '$1% · sai hướng'],
    // ---- add stock / TSX
    [/^Added (.+?)\. Scoring it now…$/, '已加入 $1，評分緊…', '已新增 $1，正在評分…', 'Đã thêm $1. Đang chấm điểm…'], [/^Looking for (.+) on the TSX…$/, '喺 TSX 搵緊 $1…', '正在 TSX 查詢 $1…', 'Đang tìm $1 trên TSX…'],
    [/^Added (.+) · (.*)\. The model is learning it now\.$/, '已加入 $1 · $2。模型而家學緊。', '已新增 $1 · $2。模型正在學習。', 'Đã thêm $1 · $2. Mô hình đang học nó.'], [/^(.+) is ready$/, '$1 準備好', '$1 已就緒', '$1 sẵn sàng'],
    [/^(.+) isn't tracked yet\.$/, '$1 未有追蹤。', '$1 尚未追蹤。', '$1 chưa được theo dõi.'], [/^Start tracking it$/, '開始追蹤', '開始追蹤', 'Bắt đầu theo dõi'],
    [/^Price updates$/, '價格更新', '價格更新', 'Cập nhật giá'],
    [/^Average price target$/, '平均目標價', '平均目標價', 'Giá mục tiêu trung bình'], [/^from (\d+) analysts$/, '（$1 位分析師）', '（$1 位分析師）', 'từ $1 chuyên gia'],
    [/^of (\d+) analysts rate it a buy$/, '（共 $1 位分析師）建議買入', '（共 $1 位分析師）評為買進', 'trong $1 chuyên gia khuyên mua'],
    [/^Trend: (.+) buy$/, '趨勢：$1 建議買入', '趨勢：$1 評為買進', 'Xu hướng: $1 khuyên mua'],
    [/^(\d+) trades? · (.+)$/, '$1 次 · $2', '$1 筆 · $2', '$1 lệnh · $2'], [/^Bought ([\d,]+)$/, '買入 $1', '買進 $1', 'Mua $1'], [/^Sold ([\d,]+)$/, '賣出 $1', '賣出 $1', 'Bán $1'],
    [/^· expected EPS$/, '· 預期每股盈利', '· 預期每股盈餘', '· EPS dự kiến'], [/^· revenue$/, '· 收入', '· 營收', '· doanh thu'],
    [/^TSX prices for (.+) come from (.+) \(last update (.+)\)\.$/, '$1 嘅 TSX 價格來自 $2（最後更新：{3}）。', '$1 的 TSX 價格來自 $2（最後更新：{3}）。', 'Giá TSX của $1 lấy từ $2 (cập nhật lần cuối {3}).'],
    [/^It refreshes about every 20 minutes during market hours\.$/, '開市時間大約每 20 分鐘更新。', '開盤時間約每 20 分鐘更新。', 'Cập nhật chừng 20 phút một lần trong giờ giao dịch.'], [/^It refreshes every 20 minutes\.$/, '每 20 分鐘更新。', '每 20 分鐘更新。', 'Cập nhật mỗi 20 phút.'],
    [/^This free source gives end-of-day prices\.$/, '呢個免費來源只提供收市價。', '這個免費來源只提供收盤價。', 'Nguồn miễn phí này chỉ cho giá cuối ngày.'], [/^Trade-by-trade data for Toronto needs a paid plan\.$/, '多倫多逐筆成交數據要付費計劃。', '多倫多逐筆成交資料需付費方案。', 'Dữ liệu từng lệnh của Toronto cần gói trả phí.'],
    [/^Only (\d+) days of history came back, so the self-teaching forecast skips this stock; EODHD or Financial Modeling Prep give more\.$/, '只攞到 $1 日歷史，所以自學預測會跳過呢隻股票；EODHD 或 Financial Modeling Prep 會畀多啲。', '只取得 $1 天歷史資料，自學預測會略過這檔股票；EODHD 或 Financial Modeling Prep 提供更多。', 'Chỉ lấy được $1 ngày lịch sử nên dự đoán tự học bỏ qua mã này; EODHD hay Financial Modeling Prep cho nhiều hơn.'],
    // ---- plan
    [/^Your plan for (.+)$/, '你嘅 $1 計劃', '你的 $1 計畫', 'Kế hoạch cho $1'], [/^Buy (\d+) shares?$/, '買入 $1 股', '買進 $1 股', 'Mua $1 cổ phiếu'], [/^Short (\d+) shares?$/, '沽空 $1 股', '放空 $1 股', 'Bán khống $1 cổ phiếu'],
    [/^The first target is only (.+)R away, so the reward is too small for the risk\.$/, '第一目標只係 $1R，回報同風險比太細。', '第一目標只有 $1R，報酬相對風險太小。', 'Mục tiêu đầu chỉ cách $1R, phần thưởng quá nhỏ so với rủi ro.'],
    [/^If you still go ahead: (buy|short) (\d+) shares?, (.+) · (.+)% of your account$/, '如果你仍然要做：{1} $2 股，$3 · 佔戶口 $4%', '如果你仍要進場：{1} $2 股，$3 · 占帳戶 $4%', 'Nếu vẫn muốn vô: {1} $2 cổ phiếu, $3 · $4% tài khoản'], [/^buy$/, '買入', '買進', 'mua'], [/^short$/, '沽空', '放空', 'bán khống'],
    [/^about (.+) · (.+)% of your account$/, '大約 $1 · 佔戶口 $2%', '約 $1 · 占帳戶 $2%', 'chừng $1 · $2% tài khoản'],
    [/^Suggested: just below the recent low of (.+), plus half a normal day's move as a buffer\. If it trades there, the idea is broken\.$/, '建議：最近低位 $1 下面少少，再加半日正常波幅做緩衝。去到呢個價，即係個想法唔成立。', '建議：略低於近期低點 $1，再加半天正常波動作緩衝。跌到這裡代表想法不成立。', 'Gợi ý: ngay dưới đáy gần đây $1, cộng thêm nửa biên độ một ngày làm vùng đệm. Giá chạm đó là ý tưởng hỏng.'],
    [/^Raise the stop under each new higher low, or 2 daily moves \((.+)\) below the best close\.$/, '每次出現更高嘅低位就將止蝕上移，或者擺喺最高收市價下面 2 個日波幅（$1）。', '每出現更高的低點就上移停損，或設在最佳收盤價下方 2 個日波動（$1）。', 'Dời điểm cắt lỗ lên dưới mỗi đáy cao hơn, hoặc cách giá đóng cửa cao nhất 2 lần biên độ ngày ($1).'],
    [/^It closes a day below (.+), even if the stop wasn't hit\.$/, '收市跌穿 $1，就算未觸發止蝕都要走。', '收盤跌破 $1，即使未觸及停損也要出場。', 'Đóng cửa một ngày dưới $1, dù chưa chạm cắt lỗ.'],
    [/^It closes a day above (.+), even if the stop wasn't hit\.$/, '收市升穿 $1，就算未觸發止蝕都要走。', '收盤突破 $1，即使未觸及停損也要出場。', 'Đóng cửa một ngày trên $1, dù chưa chạm cắt lỗ.'],
    [/^(.+) · sell half, then move the stop to break-even$/, '$1 · 賣一半，然後將止蝕移去成本價', '$1 · 賣出一半，再把停損移到成本價', '$1 · bán một nửa, rồi dời cắt lỗ về hòa vốn'],
    // ---- challenge / portfolio
    [/^(.+) is below its 200-day average \((.+)\)\. You are buying a long-term downtrend and hoping it turns\.$/, '$1 喺 200 日平均線（$2）之下。你係買緊長期跌勢，希望佢轉勢。', '$1 在 200 日均線（$2）之下。你是在買長期跌勢，期待它反轉。', '$1 đang dưới đường TB 200 ngày ($2). Bạn đang mua xu hướng giảm dài hạn và mong nó đảo chiều.'],
    [/^Over 3 months it returned (.+)% against (.+)% for the S&P 500\. Why own it instead of the index\?$/, '3 個月回報 $1%，標普 500 係 $2%。點解要揸佢而唔買指數？', '3 個月報酬 $1%，標普 500 為 $2%。為什麼要持有它而不是指數？', '3 tháng nó lời $1% so với $2% của S&P 500. Sao không mua chỉ số luôn?'],
    [/^Earnings land in (\d+) trading days, inside your holding period\.$/, '$1 個交易日後公佈業績，喺你持有期之內。', '$1 個交易日後公布財報，在你的持有期內。', 'Báo cáo sau $1 ngày giao dịch, nằm trong thời gian giữ.'],
    [/^RSI (\d+) says it has run hard\. Late buyers often become the sellers' exit\.$/, 'RSI $1 顯示佢已經升得好勁。遲入市嘅人通常變咗人哋嘅出口。', 'RSI $1 顯示它已大漲。晚進場的人常成為別人的出場對象。', 'RSI $1 cho thấy nó chạy mạnh rồi. Người mua trễ hay thành lối thoát cho người bán.'],
    [/^If every stop is hit, you lose about (.+)% of your account\.$/, '如果所有止蝕都觸發，你會蝕大約戶口 $1%。', '若所有停損都被觸發，你約損失帳戶的 $1%。', 'Nếu mọi điểm cắt lỗ đều bị chạm, bạn mất chừng $1% tài khoản.'],
    [/^Trim (.+) toward 25% of your account\. No single stock should be able to sink your year\.$/, '將 $1 減到大約戶口 25%。唔應該有單一股票可以拖沉你成年。', '把 $1 減到接近帳戶的 25%。不該有單一股票能拖垮你一整年。', 'Giảm $1 về khoảng 25% tài khoản. Không mã nào được phép nhấn chìm cả năm của bạn.'],
    [/^lose about (.+) \((.+)\) if hit$/, '觸發就蝕大約 $1（$2）', '觸發時約虧損 $1（$2）', 'chạm thì lỗ chừng $1 ($2)'],
    [/^sell half \((.+)R\) and move the stop to (.+)$/, '賣一半（$1R），然後將止蝕移去 $2', '賣出一半（$1R），並把停損移到 $2', 'bán một nửa ($1R) rồi dời cắt lỗ lên $2'],
    [/^→ pick this site's repo\. Expiration: up to a year\.$/, '→ 揀呢個網站嘅儲存庫。有效期：最多一年。', '→ 選擇本網站的儲存庫。有效期限：最長一年。', '→ chọn repo của trang này. Thời hạn: tối đa một năm.'],
    [/^\. Nothing else\.$/, '。其他乜都唔使。', '。其他都不需要。', '. Không cần gì khác.'],
    [/^Repository access:$/, 'Repository access（儲存庫存取）：', 'Repository access（儲存庫存取）：', 'Repository access (quyền truy cập repo):'],
    [/^(\d+) positions? is easy to manage\.$/, '$1 個持倉好容易管理。', '$1 個部位很好管理。', '$1 vị thế thì dễ quản lý.'],
  ];

  const L = ['zh-HK', 'zh-TW', 'vi'], out = {};
  L.forEach((l, i) => { const d = {}; E.forEach(r => { d[r[0]] = r[i + 1]; }); out[l] = { dict: d, pat: P.map(r => [r[0], r[i + 1]]) }; });
  out.names = { en: 'English', 'zh-HK': '廣東話（繁體・香港）', 'zh-TW': '國語（繁體・台灣）', vi: 'Tiếng Việt (miền Nam)' };
  out.locale = { en: undefined, 'zh-HK': 'zh-HK', 'zh-TW': 'zh-TW', vi: 'vi-VN' };
  out.gt = { 'zh-HK': 'yue', 'zh-TW': 'zh-TW', vi: 'vi' }; // Google Translate target for news links
  out.wiki = { 'zh-HK': ['zh', 'zh-hk'], 'zh-TW': ['zh', 'zh-tw'], vi: ['vi', 'vi'] };
  out.claude = { 'zh-HK': 'Please answer in Cantonese, written in Traditional Chinese (Hong Kong style).', 'zh-TW': 'Please answer in Mandarin, written in Traditional Chinese (Taiwan style).', vi: 'Please answer in Vietnamese (Southern / Saigon style).' };
  window.I18N = out;

  // ---- runtime
  let LANG = 'en'; try { LANG = JSON.parse(localStorage.getItem('sd.lang')) || 'en'; } catch {}
  if (!out[LANG]) LANG = 'en';
  out.lang = LANG; out.loc = out.locale[LANG];
  const cur = out[LANG], CJK = LANG.startsWith('zh'), memo = new Map();
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  function one(c) {
    if (!c) return null;
    if (has(cur.dict, c)) return cur.dict[c];
    if (memo.has(c)) return memo.get(c);
    let r = null;
    for (const [re, rep] of cur.pat) { const m = c.match(re); if (m) { r = rep.replace(/\{(\d)\}/g, (_, i) => one(m[i]) ?? m[i] ?? '').replace(/\$(\d)/g, (_, i) => m[i] ?? ''); break; } }
    if (r == null) { const ss = c.split(/(?<=[.!?。])\s+(?=[A-Z0-9$(“])/); if (ss.length > 1) { const ts = ss.map(one); if (ts.some(x => x != null)) r = ts.map((x, i) => x ?? ss[i]).join(CJK ? '' : ' '); } }
    if (r == null && c.includes(' · ')) { const ps = c.split(' · '), ts = ps.map(x => one(x.trim())); if (ts.some(x => x != null)) r = ts.map((x, i) => x ?? ps[i]).join(' · '); }
    if (r != null && CJK) r = r.replace(/(\p{Script=Han})(SPY|XIU|TSX|S&P)/gu, '$1 $2').replace(/(SPY|XIU)(\p{Script=Han})/gu, '$1 $2');
    if (memo.size > 5000) memo.clear();
    memo.set(c, r); return r;
  }
  function tr(s) {
    if (LANG === 'en' || s == null) return s;
    s = String(s); const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const r = one(m[2]); return r == null ? s : m[1] + r + m[3];
  }
  out.tr = tr;
  if (LANG === 'en') return;
  document.documentElement.lang = LANG;
  const SKIP = /^(SCRIPT|STYLE|CODE|TEXTAREA|PRE)$/;
  const skip = el => { for (let e = el; e && e !== document.body; e = e.parentElement) if (SKIP.test(e.tagName) || e.hasAttribute('translate') && e.getAttribute('translate') === 'no') return true; return false; };
  const ATTR = ['placeholder', 'aria-label', 'title'];
  function node(n) {
    if (n.nodeType === 3) { if (!/[A-Za-z]/.test(n.nodeValue) || skip(n.parentElement)) return; const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
    if (n.nodeType !== 1 || skip(n)) return;
    for (const a of ATTR) if (n.hasAttribute(a)) { const v = n.getAttribute(a), t = tr(v); if (t !== v) n.setAttribute(a, t); }
    const w = document.createTreeWalker(n, 5); let x;
    while ((x = w.nextNode())) { if (x.nodeType === 3) node(x); else if (!skip(x)) for (const a of ATTR) if (x.hasAttribute(a)) { const v = x.getAttribute(a), t = tr(v); if (t !== v) x.setAttribute(a, t); } }
  }
  function start() {
    node(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') node(m.target); else if (m.type === 'attributes') node(m.target); else m.addedNodes.forEach(node); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
