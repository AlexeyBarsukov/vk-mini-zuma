gdjs.GameOverCode = {};
gdjs.GameOverCode.localVariables = [];
gdjs.GameOverCode.GDLostTextObjects1= [];
gdjs.GameOverCode.GDLostTextObjects2= [];
gdjs.GameOverCode.GDRestartObjects1= [];
gdjs.GameOverCode.GDRestartObjects2= [];
gdjs.GameOverCode.GDNewPanelSpriteObjects1= [];
gdjs.GameOverCode.GDNewPanelSpriteObjects2= [];


gdjs.GameOverCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Restart"), gdjs.GameOverCode.GDRestartObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCode.GDRestartObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCode.GDRestartObjects1[i].IsClicked((typeof eventsFunctionContext !== 'undefined' ? eventsFunctionContext : undefined)) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCode.GDRestartObjects1[k] = gdjs.GameOverCode.GDRestartObjects1[i];
        ++k;
    }
}
gdjs.GameOverCode.GDRestartObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}}

}


};

gdjs.GameOverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameOverCode.GDLostTextObjects1.length = 0;
gdjs.GameOverCode.GDLostTextObjects2.length = 0;
gdjs.GameOverCode.GDRestartObjects1.length = 0;
gdjs.GameOverCode.GDRestartObjects2.length = 0;
gdjs.GameOverCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewPanelSpriteObjects2.length = 0;

gdjs.GameOverCode.eventsList0(runtimeScene);
gdjs.GameOverCode.GDLostTextObjects1.length = 0;
gdjs.GameOverCode.GDLostTextObjects2.length = 0;
gdjs.GameOverCode.GDRestartObjects1.length = 0;
gdjs.GameOverCode.GDRestartObjects2.length = 0;
gdjs.GameOverCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewPanelSpriteObjects2.length = 0;


return;

}

gdjs['GameOverCode'] = gdjs.GameOverCode;
