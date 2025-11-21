import { useContext } from 'react';
import { LogicContext } from '../contexts';

export default function useLogic() {
    return useContext(LogicContext);
}
