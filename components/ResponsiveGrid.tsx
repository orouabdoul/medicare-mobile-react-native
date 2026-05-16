import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';

type ResponsiveGridProps = {
  children: React.ReactNode;
  columns?: number;
  gap?: number;
  style?: ViewStyle;
  minColumnWidth?: number;
};

/**
 * Composant de grille responsive qui s'adapte automatiquement
 * au nombre de colonnes en fonction de la taille de l'écran
 */
export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  children,
  columns: fixedColumns,
  gap,
  style,
  minColumnWidth = 150,
}) => {
  const { columns: autoColumns, spacing, getColumnWidth } = useResponsiveLayout();
  
  const columns = fixedColumns || autoColumns;
  const gapSize = gap !== undefined ? gap : spacing.md;
  
  const childrenArray = React.Children.toArray(children);
  
  return (
    <View style={[styles.container, { gap: gapSize }, style]}>
      {childrenArray.map((child, index) => (
        <View
          key={index}
          style={{
            width: getColumnWidth(columns, gapSize),
          }}
        >
          {child}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
});
