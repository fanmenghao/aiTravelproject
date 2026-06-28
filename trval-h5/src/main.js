import { createApp } from 'vue'

//import './style.css'
import 'vant/lib/index.css'
import Vant from 'vant'
import router from './router'
import App from './App.vue'
import { Card,Tabbar,TabbarItem,NavBar,NoticeBar, Field } from 'vant'
import { Popup,Picker,Button ,Icon,Grid,GridItem} from 'vant'
import { Loading ,Empty ,Collapse,CollapseItem } from 'vant'
import { Cell ,CellGroup ,Tag } from 'vant'

const app = createApp(App)
app.use(Vant)
//app.use(Button)
app.use(Card)
app.use(Tabbar)
app.use(TabbarItem)
app.use(NavBar)
app.use(router)
app.use(NoticeBar)
app.use(Popup)
app.use(Picker)
app.use(Button)
app.use(Icon)
app.use(Grid)
app.use(GridItem)
app.use(Loading)
app.use(Field)
app.use(Empty)
app.use(Collapse)
app.use(CollapseItem)
app.use(Cell)
app.use(CellGroup)
app.use(Tag)
app.mount('#app')







