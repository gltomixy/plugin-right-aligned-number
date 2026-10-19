import React from 'react';
import { ClickableFieldModel } from '@nocobase/client-v2';
import { DisplayItemModel } from '@nocobase/flow-engine';
import { tExpr } from '../locale';

export class DisplayRightFieldModel extends ClickableFieldModel {

  public renderComponent(value: string | number) {
    const React = this.context.React;
    
    // model?.props から overflowMode と step を取得
    const { prefix, suffix, overflowMode, step } = this.context.model?.props || {};

    const rawValue = value !== undefined && value !== null ? value : this.context.value;
    
    // 空文字や空白文字列、あるいは null/undefined の場合は早期リターン
    if (rawValue === undefined || rawValue === null || String(rawValue).trim() === '') {
      return null;
    }

    // 数値変換を試みる（文字列の "0" も正しく判定するため、型変換を考慮）
    const numValue = Number(rawValue);
    
    let formattedText = '';

    // 【修正】数値に変換可能、かつ、rawValue自体が純粋な空白ではない場合（"abc"などは NaN になる）
    if (!isNaN(numValue) && typeof rawValue !== 'boolean') {
      // step（例: "0.01" や "0.1"）から小数点以下の桁数を自動計算
      let fractionDigits = 0;
      if (step) {
        const stepStr = String(step);
        if (stepStr.includes('.')) {
          fractionDigits = stepStr.split('.')[1].length;
        }
      }

      // 計算された桁数（fractionDigits）をフォーマットに適用
      formattedText = numValue.toLocaleString(undefined, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits
      });
    } else {
      // 【追加】数値に変換できない文字列（"test1" など）の場合は、そのままテキストとして扱う
      formattedText = String(rawValue);
    }

    const whiteSpace = overflowMode === 'wrap' ? 'pre-line' : 'nowrap';
  
    // 【修正】textAlign を 'center' から 'right' に戻し、確実に右詰めにします
    const fieldStyle = {
      display: 'block',
      width: '100%',
      whiteSpace: whiteSpace,
      textAlign: 'right',
      paddingRight: '8px',
    } as const;

    return (
      <span style={fieldStyle}>
        {prefix}
        {formattedText}
        {suffix}
      </span>
    );
  }
}

DisplayRightFieldModel.define({
  label: tExpr('Right-aligned-Number'),
});

// 各種数値系および文字列インターフェースにバインド
DisplayItemModel.bindModelToInterface('DisplayRightFieldModel', [
  'input',
  'number',
  'integer',
  'float',
  'percent',
  'currency'
]);
