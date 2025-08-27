import { decremented, incremented } from "@/app/store/store";
import { Button, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export function ContadorView() {
    const count = useSelector((state: any) => state.counter.value);
    const dispatch = useDispatch();

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ padding: 60, fontSize:20, fontWeight:'bold', backgroundColor:'gray', borderRadius:75 }}>{count}</Text>
            <View style={{ margin: 15, width:250 }}>
                <Button title={"incrementar"} onPress={() => dispatch(incremented())}></Button>
            </View>
            <View style={{margin:15, width:250}}>
                <Button title={"decrementar"} onPress={() => dispatch(decremented())}></Button>
            </View>
        </View>


    );
}