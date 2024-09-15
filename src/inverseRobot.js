'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newEntries = Object.entries(robot).map(element => {
    return [String(element[1]), element[0]];
  });

  const uniqueKeys = new Set();

  newEntries.forEach(element => {
    uniqueKeys.add(element[0]);
  });

  if (uniqueKeys.size !== newEntries.length) {
    return null;
  };

  return Object.fromEntries(newEntries);
}

module.exports = inverseRobot;
