import {Input} from '../../../../components/input';

export const render = ({
  item,
  action = () => {},
}: {
  item: {
    isNumber?: boolean;
    value: string;
    onChange: (val: string) => void;
    error: boolean;
    text: string;
  };
  action?: () => void;
}) => {
  return <Input item={item} action={action} />;
};
