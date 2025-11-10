import Text from "../../../components/text";
import BadgeIcon from "../../../components/badge-icon";
import ButtonIcon from "../../../components/button-icon";
import { formatCurrencyBRL, routes } from "../../../helpers/utils";
import { CATEGORY, type Refund } from "../models/refund";

import CaretLeftIcon from "../../../assets/icons/CaretLeft.svg?react";
import CaretRightIcon from "../../../assets/icons/CaretRight.svg?react";
import BedIcon from "../../../assets/icons/Bed.svg?react";
import ForkKnifeIcon from "../../../assets/icons/ForkKnife.svg?react";
import PoliceCarIcon from "../../../assets/icons/PoliceCar.svg?react";
import WrenchIcon from "../../../assets/icons/Wrench.svg?react";
import ReceiptIcon from "../../../assets/icons/Receipt.svg?react";
import { useNavigate } from "react-router-dom";
import Skeleton from "../../../components/skeleton";
import useRefunds from "../hooks/use-refunds";

const CATEGORY_ICON_MAP = {
  hosting: BedIcon,
  food: ForkKnifeIcon,
  transport: PoliceCarIcon,
  services: WrenchIcon,
  other: ReceiptIcon,
};

function RefundsListItem({ refund }: { refund: Refund }) {
  const navigate = useNavigate();
  const { category, title, value, id } = refund;

  const handleClick = () => {
    navigate(routes.refundRequestDetails.replaceAll(":id", id));
  };

  return (
    <li
      onClick={handleClick}
      className="flex flex-1 items-center gap-3 py-1 px-2 rounded cursor-pointer hover:bg-secondary/20"
    >
      <BadgeIcon svg={CATEGORY_ICON_MAP[category]} />
      <div className="flex-1 flex flex-col">
        <Text variant="label-small-bold">{title}</Text>
        <Text variant="label-extra-small" className="text-gray-200 font-normal">
          {CATEGORY[category]}
        </Text>
      </div>
      <div className="flex gap-1 items-center">
        <Text variant="label-extra-small" className="text-gray-200 font-normal">
          R$
        </Text>
        <Text variant="label-small-bold">{formatCurrencyBRL(value)}</Text>
      </div>
    </li>
  );
}

interface RefundsListProps {
  refunds: Refund[];
  currentPage: number;
  totalPages: number;
  loading?: boolean;
}

export default function RefundsList({
  refunds,
  loading,
  currentPage,
  totalPages,
}: RefundsListProps) {
  const { filters } = useRefunds();

  const handleClickNextPage = () => {
    if (currentPage < totalPages) {
      filters.setPage(currentPage + 1);
    }
  };

  const handleClickPreviousPage = () => {
    if (currentPage > 1) {
      filters.setPage(currentPage - 1);
    }
  };

  const canGoToNextPage = currentPage < totalPages;
  const canGoToPreviousPage = currentPage > 1;

  return (
    <section>
      <ul className="flex flex-col gap-4">
        {!loading &&
          refunds.map((refund) => (
            <RefundsListItem key={refund.id} refund={refund} />
          ))}

        {loading &&
          Array.from({ length: 5 }).map((_, index) => (
            <li
              className="flex flex-1 items-center gap-3 py-1 px-2"
              key={`refunds-list-item-${index}`}
            >
              <Skeleton rounded="full" className="w-8 h-8" />
              <div className="flex flex-col flex-1 gap-0.5">
                <Skeleton rounded="sm" className="h-5 w-32" />
                <Skeleton rounded="sm" className="h-4 w-18" />
              </div>
              <Skeleton rounded="sm" className="h-5 w-16" />
            </li>
          ))}
      </ul>
      <nav className="flex items-center justify-center gap-2.5 mt-6">
        <ButtonIcon
          size="sm"
          disabled={loading || !canGoToPreviousPage}
          svg={CaretLeftIcon}
          onClick={handleClickPreviousPage}
        />
        {loading ? (
          <Skeleton className="w-6 h-6" />
        ) : (
          <Text variant="paragraph-medium" className="text-gray-200">
            {currentPage}/{totalPages}
          </Text>
        )}

        <ButtonIcon
          size="sm"
          disabled={loading || !canGoToNextPage}
          svg={CaretRightIcon}
          onClick={handleClickNextPage}
        />
      </nav>
    </section>
  );
}
