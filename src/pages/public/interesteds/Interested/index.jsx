import React from 'react';
import { Link } from 'react-router-dom';
import { useInterestList } from '../../../../hooks/useInterestList';

function Interested() {

  const { interestList, remove, clearAll } = useInterestList();

  if (!interestList || interestList.length === 0) {
    return <div className='text-center'>Hãy cho chúng tôi biết bạn đang quan tâm sản phẩm gì nhé!</div>;
  }
  return (
    <div >
      <h3>Sản phẩm bạn đang quan tâm ({interestList.length})</h3>
      <div>
        {interestList.length > 0 &&  interestList.map((product) => (
          <div key={product.id} className="item">
            <span>{product.name}</span>
            <button onClick={() => remove(item.id)}>Xoá</button>
          </div>
        ))}
      </div>

      {interestList.length > 0 && (
        <div>
          <button onClick={clearAll} style={{ marginTop: '10px', color: 'red' }}>
          Xoá tất cả
        </button>
        <div>
          <Link to="/chat-bots">Tư vấn</Link>
        </div>
        </div>
      )}
    </div>
  );
}

export default Interested;